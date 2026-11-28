// 会員（子ども）の登録とログイン。本部が登録し、会員は会員番号とパスワードでログインする。
// 確認用プロトタイプのため、会員名簿はこの端末のブラウザの中（localStorage）だけに保存する。
// パスワードはハッシュ化して保存するが、本番ではサーバー側の認証（main ブランチの Supabase 等）に置きかえる前提。
export const MKEY = 'ceokids.members.v1';
const SKEY = 'ceokids.session.v1';

// 学年（年長〜大学生・社会人）。登録した年度から、毎年4月1日に1つ上がる。
export const GRADES = ['年長', '小1', '小2', '小3', '小4', '小5', '小6', '中1', '中2', '中3', '高1', '高2', '高3', '大学生・社会人'];
export const GENDERS = ['男', '女'];
export const acadYear = (d = new Date()) => (d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1);
export const gradeNow = (m, d = new Date()) => Math.min(GRADES.length - 1, m.grade.idx + Math.max(0, acadYear(d) - m.grade.year));
export const nextPromotion = (d = new Date()) => `${acadYear(d) + 1}年4月1日`;

// 確認用の見本会員（各パート1人）。初期パスワードはすべて 1234。
const DEMO = [
  ['CK-00001', 'さくら', 2, '女', '通学コース'],
  ['CK-00002', 'はると', 5, '男', '通学コース'],
  ['CK-00003', 'ゆい', 8, '女', 'オンラインコース'],
  ['CK-00004', 'そうた', 11, '男', '通学コース'],
  ['CK-00005', 'みらい', 13, '女', 'オンラインコース'],
];
export const DEMO_PASSWORD = '1234';
const DEFAULT_COURSES = ['通学コース', 'オンラインコース', '個別指導コース'];

export async function hash(id, pw) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`ceokids:${id}:${pw}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

let M = null;
export function members() {
  if (M) return M;
  try { M = JSON.parse(localStorage.getItem(MKEY)); } catch { M = null; }
  return M;
}
export function saveMembers() { try { localStorage.setItem(MKEY, JSON.stringify(M)); } catch {} }
export function reloadMembers() { M = null; return members(); }

// 初回：見本の会員を登録しておく
export async function ensureMembers() {
  if (members()) return M;
  M = { courses: [...DEFAULT_COURSES], list: [] };
  for (const [no, name, idx, gender, course] of DEMO) {
    const id = 'm' + no.replace(/\D/g, '');
    M.list.push({ id, no, name, gender, course, grade: { idx, year: acadYear() }, pw: await hash(id, DEMO_PASSWORD), initial: true, demo: true, created: Date.now() });
  }
  saveMembers(); return M;
}
export const byId = (id) => members()?.list.find((m) => m.id === id) || null;
export const byNo = (no) => members()?.list.find((m) => m.no.toUpperCase() === String(no).trim().toUpperCase()) || null;
export function nextNo() {
  const n = Math.max(0, ...(members()?.list || []).map((m) => +m.no.replace(/\D/g, '') || 0)) + 1;
  return `CK-${String(n).padStart(5, '0')}`;
}
// 覚えやすい初期パスワード（数字4けた＋英小文字2字）
export function genPassword() {
  const a = new Uint32Array(3); crypto.getRandomValues(a);
  const L = 'abcdefghjkmnpqrstuvwxyz';
  return String(a[0] % 10000).padStart(4, '0') + L[a[1] % L.length] + L[a[2] % L.length];
}
export async function addMember({ no, name, gradeIdx, gender, course, password }) {
  const id = 'm' + Date.now().toString(36);
  M.list.push({ id, no, name, gender, course, grade: { idx: gradeIdx, year: acadYear() }, pw: await hash(id, password), initial: true, created: Date.now() });
  saveMembers(); return id;
}
export async function setPassword(m, pw, initial) { m.pw = await hash(m.id, pw); m.initial = !!initial; saveMembers(); }
export function removeMember(id) {
  M.list = M.list.filter((m) => m.id !== id); saveMembers();
  try { localStorage.removeItem(stateKey(id)); } catch {}
}

// ログイン状態（ブラウザのタブ間で共有）
export const stateKey = (id) => `ceokids.kids.v1.${id}`;
export function session() { try { return JSON.parse(localStorage.getItem(SKEY)); } catch { return null; } }
export function current() { const s = session(); return s ? byId(s.id) : null; }
export async function login(no, pw) {
  const m = byNo(no); if (!m) return { ok: false, why: '会員番号かパスワードがちがいます。' };
  if ((await hash(m.id, pw)) !== m.pw) return { ok: false, why: '会員番号かパスワードがちがいます。' };
  try { localStorage.setItem(SKEY, JSON.stringify({ id: m.id, t: Date.now() })); } catch {}
  return { ok: true, m };
}
export function logout() { try { localStorage.removeItem(SKEY); } catch {} }
// はじめてのログインでパスワードの変更が必要か（本部が「子どもの画面で確認」で開いたときは不要）
export function mustChange() { const s = session(); const m = current(); return !!(m && m.initial && !s?.staff); }
