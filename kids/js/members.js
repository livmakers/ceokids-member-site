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
// コースごとの総回数（仮の値。本部の画面で変更できる）
const DEFAULT_LESSONS = { '通学コース': 48, 'オンラインコース': 24, '個別指導コース': 36 };
export const DEFAULT_ROOM = '銀座教室';
// 教室ごとに対応できるコース（登録制。本部が登録する。見本の値）
const DEFAULT_ROOMS = { '銀座教室': ['通学コース', 'オンラインコース', '個別指導コース'], '名古屋教室': ['通学コース', 'オンラインコース'] };
// 見本会員の、これまでの受講回数（確認用のサンプル）
const DEMO_DONE = { 'CK-00001': 18, 'CK-00002': 31, 'CK-00003': 9, 'CK-00004': 40, 'CK-00005': 5 };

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
  if (members()) return migrate();
  M = { courses: [...DEFAULT_COURSES], list: [] };
  for (const [no, name, idx, gender, course] of DEMO) {
    const id = 'm' + no.replace(/\D/g, '');
    M.list.push({ id, no, name, gender, course, room: DEFAULT_ROOM, grade: { idx, year: acadYear() }, pw: await hash(id, DEMO_PASSWORD), initial: true, demo: true, created: Date.now() });
  }
  return migrate();
}
// 受講状況の項目を足す（以前のデータにも）
function migrate() {
  let ch = false;
  if (!M.lessons) { M.lessons = {}; ch = true; }
  for (const c of M.courses) if (!(c in M.lessons)) { M.lessons[c] = DEFAULT_LESSONS[c] || 24; ch = true; }
  for (const m of M.list) if (!m.room) { m.room = DEFAULT_ROOM; ch = true; }
  if (!M.rooms) { M.rooms = JSON.parse(JSON.stringify(DEFAULT_ROOMS)); ch = true; }
  for (const m of M.list) if (!M.rooms[m.room]) { M.rooms[m.room] = [...M.courses]; ch = true; }
  if (!M.attend) {
    M.attend = []; ch = true;
    const d = new Date(); d.setDate(d.getDate() - 7); const day = ymd(d);
    for (const m of M.list) if (DEMO_DONE[m.no]) M.attend.push({ id: 'a' + m.id, mid: m.id, date: day, n: DEMO_DONE[m.no], room: m.room, memo: 'これまでの合計（見本）', t: d.getTime() });
  }
  if (ch) saveMembers();
  return M;
}

// 受講状況（教室が入力し、本部が一元管理する）
export const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const roomNames = () => Object.keys(members()?.rooms || {});
export const roomCourses = (room) => (members()?.rooms?.[room] || []).filter((c) => members().courses.includes(c));
export const lessonTotal = (course) => members()?.lessons?.[course] || 0;
export const attendOf = (mid) => (members()?.attend || []).filter((a) => a.mid === mid);
export const doneCount = (mid) => attendOf(mid).reduce((s, a) => s + a.n, 0);
export const lastAttend = (mid) => attendOf(mid).map((a) => a.date).sort().pop() || '';
export function progressOf(m) {
  const total = lessonTotal(m.course), done = doneCount(m.id);
  return { total, done, left: Math.max(0, total - done), rate: total ? Math.min(1, done / total) : 0, last: lastAttend(m.id) };
}
export function addAttend(list) { // list: [{ mid, date, n, room, memo }]
  reloadMembers(); migrate();
  for (const a of list) M.attend.push({ id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: Date.now(), ...a });
  saveMembers();
}
export function removeAttend(id) { reloadMembers(); M.attend = M.attend.filter((a) => a.id !== id); saveMembers(); }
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
export async function addMember({ no, name, gradeIdx, gender, course, room, password }) {
  const id = 'm' + Date.now().toString(36);
  M.list.push({ id, no, name, gender, course, room: room || DEFAULT_ROOM, grade: { idx: gradeIdx, year: acadYear() }, pw: await hash(id, password), initial: true, created: Date.now() });
  saveMembers(); return id;
}
export async function setPassword(m, pw, initial) { m.pw = await hash(m.id, pw); m.initial = !!initial; saveMembers(); }
export function removeMember(id) {
  M.list = M.list.filter((m) => m.id !== id); M.attend = (M.attend || []).filter((a) => a.mid !== id); saveMembers();
  try { localStorage.removeItem(stateKey(id)); } catch {}
}

// ログイン状態（ブラウザのタブ間で共有）
export const stateKey = (id) => `ceokids.kids.v1.${id}`;
export function session() { try { return JSON.parse(localStorage.getItem(SKEY)); } catch { return null; } }
export function current() { const s = session(); return s ? byId(s.id) : null; }
export async function login(no, pw) {
  reloadMembers(); // 別のタブ（本部の画面）で登録した直後でもログインできるよう、名簿を読み直す
  const m = byNo(no); if (!m) return { ok: false, why: '会員番号かパスワードがちがいます。' };
  if ((await hash(m.id, pw)) !== m.pw) return { ok: false, why: '会員番号かパスワードがちがいます。' };
  try { localStorage.setItem(SKEY, JSON.stringify({ id: m.id, t: Date.now() })); } catch {}
  return { ok: true, m };
}
export function logout() { try { localStorage.removeItem(SKEY); } catch {} }
// はじめてのログインでパスワードの変更が必要か（本部が「子どもの画面で確認」で開いたときは不要）
export function mustChange() { const s = session(); const m = current(); return !!(m && m.initial && !s?.staff); }
