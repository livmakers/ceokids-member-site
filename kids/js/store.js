// 端末の中だけに保存する「データの箱」（localStorage）。サーバーには送りません。
import { D } from './data.js';
import { daysAgo, dayKey, diffDays, rb, plain, uid } from './util.js';

const KEY = 'ceokids.kids.v1';
export let S = null;

const clone = (o) => JSON.parse(JSON.stringify(o));
const at = (o) => { const x = { ...o }; if ('daysAgo' in x) { x.t = daysAgo(x.daysAgo); delete x.daysAgo; } return x; };

// 最初に開いたときのサンプル状態をつくる
function seed() {
  const s = clone(D.sample);
  const me = s.me;
  const steps = {};
  for (const [k, v] of Object.entries(me.steps)) steps[k] = { stars: v.stars, records: (v.records || []).map(at), comment: v.comment || '', pending: false };
  return {
    v: 1,
    classroom: s.classroom, teacher: s.teacher,
    kids: s.kids,
    profile: { nickname: s.kids[0].nickname, color: 'cream' },
    settings: { tier: 'kids', mode: 'easy', furi: true, sound: false },
    coins: me.coins,
    coinLog: me.coinLog.map(at),
    visits: { last: dayKey(new Date(daysAgo(me.visits.daysAgo))), streak: me.visits.streak, total: me.visits.total, welcomeBack: false },
    steps,
    missionsDone: me.missionsDone.map(at),
    missionData: {},
    storiesRead: me.storiesRead,
    reflections: s.reflections.map(at),
    ideas: s.ideas.map(at),
    messages: s.messages.map(at),
    blocked: s.blocked.map(at),
    works: s.works.map(at),
    stepRequests: s.stepRequests.map(at),
    survey: s.survey,
    letter: null,
    future: { now: { icon: '', text: '' }, y3: { icon: '', text: '' }, y10: { icon: '', text: '' }, company: '' },
    script: null,
    failuresMine: [],
    zukanSeen: [],
    company: null,
    owned: [], wearing: {},
    badges: {},
    kenteiPassed: {},
    unreadComments: 0,
    admin: { customMissions: [], missionOff: [], badgeN: {}, stepApproved: [] },
  };
}

export function load() {
  try { const raw = localStorage.getItem(KEY); S = raw ? JSON.parse(raw) : null; } catch { S = null; }
  if (!S || S.v !== 1) { S = seed(); checkProgress(); save(); }
  if (!S.settings.tier) S.settings.tier = 'kids';
  return S;
}
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* 保存できない環境でも表示は続ける */ } }
export function reset() { try { localStorage.removeItem(KEY); } catch {} S = seed(); checkProgress(); save(); }
// 他のタブ（保護者・先生・本部画面）で変わったら読み直す
export function onExternalChange(fn) { window.addEventListener('storage', (e) => { if (e.key === KEY) { load(); fn(); } }); }

// 文言：やさしい版／ふつう版を切り替え。{漢字|かんじ} はふりがなに。
// パート：kids＝年長〜小3／junior＝小4〜中3／senior＝高校生以上
export const TIERS = { kids: '年長〜小3', junior: '小4〜中3', senior: '高校生以上' };
export const tier = () => S?.settings.tier || 'kids';
// 文言のキー：e＝やさしい版、s＝ふつう版、a＝高校生以上の版（無ければ s → e の順に使う）
const textKey = () => tier() === 'senior' ? 'a' : (S?.settings.mode === 'std' ? 's' : 'e');
export function pick(x) {
  if (x == null) return '';
  if (typeof x === 'string') x = D.copy?.[x] ?? x;
  if (typeof x !== 'object') return String(x);
  const k = textKey();
  return k === 'a' ? (x.a ?? x.s ?? x.e) : k === 's' ? (x.s ?? x.e) : (x.e ?? x.s);
}
export function setTier(t) {
  S.settings.tier = t; S.settings.mode = t === 'kids' ? 'easy' : 'std'; S.settings.furi = t === 'kids'; save();
}
// 文言：パートと表示切替に合わせて選ぶ。{漢字|かんじ} はふりがなに。
export const T = (x) => rb(pick(x));
export const Tp = (x) => plain(pick(x));
// その子のパート向けか（tiers が無いものは全パート共通）
export const forTier = (item) => !item.tiers || item.tiers.includes(tier());

export const kidName = (id) => id === 'me' ? S.profile.nickname : (S.kids.find((k) => k.id === id)?.nickname ?? '？');

// コイン（ごほうび）
export function addCoins(amt, why) {
  S.coins = Math.max(0, S.coins + amt);
  S.coinLog.unshift({ t: Date.now(), amt, why });
  S.coinLog = S.coinLog.slice(0, 200);
  save();
}

// 来島（連続日数）。途切れても責めずに「おかえり！」
export function visit() {
  const today = dayKey();
  const v = S.visits;
  if (v.last === today) return { first: false };
  const gap = v.last ? diffDays(v.last, today) : 0;
  v.welcomeBack = gap > 1;
  v.streak = gap === 1 ? v.streak + 1 : 1;
  v.total += 1; v.last = today;
  addCoins(10, 'きょうの らいとう');
  return { first: true, welcomeBack: v.welcomeBack };
}

// アイデアの成長度：0たね 1め 2つぼみ 3はな
export function ideaPoints(i) { return (i.notes?.length || 0) + (i.comments?.length || 0) + ((i.who && i.how && i.price && i.to) ? 1 : 0); }
export function ideaStage(i) { const p = ideaPoints(i); return p >= 4 ? 3 : p >= 2 ? 2 : p >= 1 ? 1 : 0; }

export const mine = (arr) => arr.filter((x) => x.kid === 'me');
export const totalStars = () => Object.values(S.steps).reduce((a, s) => a + (s.stars || 0), 0);

// 進み具合の数（バッジ・検定の判定に使う）
export function metrics() {
  return {
    visits: S.visits.total,
    missions: S.missionsDone.length,
    reflections: mine(S.reflections).length,
    ideas: mine(S.ideas).length,
    flowers: mine(S.ideas).filter((i) => ideaStage(i) === 3).length,
    stars: totalStars(),
    company_days: S.company?.days?.length || 0,
    failures: S.failuresMine.length,
    future: ['now', 'y3', 'y10'].some((k) => S.future[k].text) ? 1 : 0,
    script: S.script ? 1 : 0,
    messages: S.messages.filter((m) => m.kid === 'me' && m.from === 'kid').length,
    stories_read: S.storiesRead.length,
    submitted: S.works.filter((w) => w.kid === 'me').length,
  };
}

// 本部が追加・お休みにしたミッションを反映した一覧
export function allMissions() {
  return [...D.missions.missions, ...S.admin.customMissions].filter((m) => !S.admin.missionOff.includes(m.id) && forTier(m));
}
export const badgeN = (b) => S.admin.badgeN[b.id] ?? b.rule.n;

// 新しくもらえるバッジ・合格した級を調べる
export function checkProgress() {
  const m = metrics(); const got = [];
  for (const b of D.badges.badges) {
    if (!S.badges[b.id] && (m[b.rule.key] || 0) >= badgeN(b)) { S.badges[b.id] = Date.now(); got.push({ kind: 'badge', b }); }
  }
  for (const lv of [...D.kentei.levels].sort((a, b) => b.kyu - a.kyu)) {
    if (S.kenteiPassed[lv.kyu]) continue;
    const ok = Object.entries(lv.req).every(([k, n]) => (m[k] || 0) >= n);
    if (!ok) break; // 上の級は順番に
    S.kenteiPassed[lv.kyu] = Date.now(); got.push({ kind: 'kyu', kyu: lv.kyu });
  }
  if (got.length) save();
  return got;
}
export function currentKyu() { const p = Object.keys(S.kenteiPassed).map(Number); return p.length ? Math.min(...p) : null; }

export function unreadCount() {
  return S.messages.filter((m) => m.kid === 'me' && m.from === 'teacher' && !m.read).length + (S.unreadComments || 0);
}
export const newId = uid;
