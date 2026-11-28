// 端末の中だけに保存する「データの箱」（localStorage）。サーバーには送りません。
import { D } from './data.js';
import { daysAgo, dayKey, diffDays, rb, plain, uid } from './util.js';
import { current, members, reloadMembers, stateKey, MKEY, progressOf } from './members.js';

// 会員ごとに別の保存場所（ceokids.kids.v1.<会員ID>）
let KEY = 'ceokids.kids.v1';
export let S = null;
export let ME = null; // ログイン中の会員（本部が登録した名簿の1件）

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
  // ログイン中の会員。保護者・先生の確認用画面では、ログイン中（いなければ名簿の最初）の会員を表示する
  ME = current() || members()?.list[0] || null;
  KEY = ME ? stateKey(ME.id) : 'ceokids.kids.v1';
  try { const raw = localStorage.getItem(KEY); S = raw ? JSON.parse(raw) : null; } catch { S = null; }
  if (!S || S.v !== 1) { S = seed(); checkProgress(); save(); }
  if (!S.settings.tier) S.settings.tier = 'kids';
  if (ME) fromMember();
  migrateKentei(); ensureStudy(); yearTick();
  syncTier();
  return S;
}
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* 保存できない環境でも表示は続ける */ } }
export function reset() { try { localStorage.removeItem(KEY); } catch {} S = seed(); checkProgress(); save(); }
// 他のタブ（保護者・先生・本部画面）で変わったら読み直す
export function onExternalChange(fn) { window.addEventListener('storage', (e) => { if (e.key === KEY || e.key === MKEY || e.key === 'ceokids.session.v1') { reloadMembers(); load(); fn(); } }); }
// 名簿の登録内容（名前・学年・男女・受講コース）を反映する。学年は名簿が正（毎年4月1日に自動で繰り上げ）
// 受講回数（教室が入力し、本部が管理する）。{ done, total, left, rate, last }
export const jukou = () => (ME ? progressOf(ME) : null);
function fromMember() {
  const m = ME; if (!S.memberOf || S.memberOf !== m.id) { S.memberOf = m.id; S.profile.nickname = m.name; }
  S.profile.grade = { idx: m.grade.idx, year: m.grade.year };
  S.member = { no: m.no, name: m.name, gender: m.gender, course: m.course };
  if (m.room) S.classroom = m.room;
  const y = new Date(m.created || Date.now()); const ay = y.getMonth() >= 3 ? y.getFullYear() : y.getFullYear() - 1;
  if (!S.joined || S.joined.year !== ay) S.joined = { year: ay, t: m.created || Date.now() };
}

// 文言：やさしい版／ふつう版を切り替え。{漢字|かんじ} はふりがなに。
// パート：kids＝年長〜小3／junior＝小4〜小6／middle＝中学生／senior＝高校生／pro＝大学生・社会人
export const TIERS = { kids: '年長〜小3', junior: '小4〜小6', middle: '中学生', senior: '高校生', pro: '大学生・社会人' };
export const TIER_ORDER = ['kids', 'junior', 'middle', 'senior', 'pro'];
export const tier = () => S?.settings.tier || 'kids';
// 中学生以上（見た目・言葉づかい・漢字表記が大人向け。である調）
export const adult = () => ['middle', 'senior', 'pro'].includes(tier());
// 小4以上は「学習コース」（島・コイン・ゲームは年長〜小3だけ）
export const isStudy = () => tier() !== 'kids';
export const COURSE = { kids: 'しまコース', junior: 'スタンダード学習コース', middle: 'ビジネス基礎コース', senior: 'ビジネス応用コース', pro: '実務コース' };
// 文言のキー：e＝やさしい版、s＝ふつう版、a＝高校生以上の版（無ければ s → e の順に使う）
const textKey = () => tier() === 'pro' ? 'p' : (tier() === 'senior' || tier() === 'middle') ? 'a' : (S?.settings.mode === 'std' ? 's' : 'e');
export function pick(x) {
  if (x == null) return '';
  if (typeof x === 'string') x = D.copy?.[x] ?? x;
  if (typeof x !== 'object') return String(x);
  const k = textKey();
  return k === 'p' ? (x.p ?? x.a ?? x.s ?? x.e) : k === 'a' ? (x.a ?? x.s ?? x.e) : k === 's' ? (x.s ?? x.e) : (x.e ?? x.s);
}
// 学年 → パートを自動で決める。学年は登録した年度から毎年4月に自動で1つ上がる。
export const GRADES = ['年長', '小1', '小2', '小3', '小4', '小5', '小6', '中1', '中2', '中3', '高1', '高2', '高3', '大学生・社会人'];
export const tierOfGrade = (i) => i <= 3 ? 'kids' : i <= 6 ? 'junior' : i <= 9 ? 'middle' : i <= 12 ? 'senior' : 'pro';
export const acadYear = (d = new Date()) => d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
export function gradeIdx() {
  const g = S.profile.grade; if (!g) return null;
  return Math.min(GRADES.length - 1, g.idx + (acadYear() - g.year));
}
export function setGrade(idx) { S.profile.grade = { idx, year: acadYear() }; if (!S.joined) S.joined = { year: acadYear(), t: Date.now() }; S.lastYear = acadYear(); setTier(tierOfGrade(idx)); }
// 継続年数（入会した年度を1年目とする）。コイン・バッジ・級はパートが上がってもすべて引き継ぐ。
export const yearsIn = () => S.joined ? acadYear() - S.joined.year + 1 : 1;
export const YEAR_BONUS = 300;
// 新しい年度になったら継続ボーナス（1回だけ）
export function yearTick() {
  if (!S.joined) return null; const y = acadYear();
  if (!S.lastYear || S.lastYear >= y) { S.lastYear = S.lastYear || y; return null; }
  S.lastYear = y; const n = yearsIn(); if (tier() === 'kids') addCoins(YEAR_BONUS * Math.min(n, 5), `けいぞく ボーナス（${n}ねんめ）`);
  return n;
}
export function syncTier() { const i = gradeIdx(); if (i != null && tierOfGrade(i) !== S.settings.tier) setTier(tierOfGrade(i)); }
export function setTier(t) {
  const prev = S.settings.tier; S.settings.tier = t; S.settings.mode = t === 'kids' ? 'easy' : 'std'; S.settings.furi = t === 'kids';
  if (prev && prev !== t) { (S.tierLog ||= []).push({ from: prev, to: t, t: Date.now() }); }
  ensureStudy(); save();
}
// 文言：パートと表示切替に合わせて選ぶ。{漢字|かんじ} はふりがなに。
export const T = (x) => rb(pick(x));
export const Tp = (x) => plain(pick(x));
// その子のパート向けか（tiers が無いものは全パート共通）
// 中学生は、専用の指定が無ければ高校生向けの教材も使う
export const forTier = (item) => !item.tiers || item.tiers.includes(tier()) || (tier() === 'middle' && item.tiers.includes('senior'));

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
  if (tier() === 'kids') addCoins(10, 'きょうの らいとう'); // コインは年長〜小3だけ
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
  // バッジ（ごほうび）は年長〜小3だけ
  if (!isStudy()) for (const b of D.badges.badges) {
    if (!S.badges[b.id] && (m[b.rule.key] || 0) >= badgeN(b)) { S.badges[b.id] = Date.now(); got.push({ kind: 'badge', b }); }
  }
  const P = passed();
  for (const lv of [...kenteiLevels()].sort((a, b) => b.kyu - a.kyu)) {
    if (P[lv.kyu]) continue;
    const ok = lv.unit ? unitPassed(lv.unit) : Object.entries(lv.req).every(([k, n]) => (m[k] || 0) >= n);
    if (!ok) break; // 上の級は順番に
    P[lv.kyu] = Date.now(); got.push({ kind: 'kyu', kyu: lv.kyu, tier: tier() });
  }
  if (got.length) save();
  return got;
}
// 学習コースは「単元の確認テストで80%以上」＝その級に合格
export const units = (t = tier()) => D.study?.[t] || [];
export const unitById = (id) => ['junior', 'middle', 'senior', 'pro'].flatMap((t) => units(t)).find((u) => u.id === id);
export const testOf = (id) => S.study.tests[id];
export const unitPassed = (id) => (S.study.tests[id]?.best || 0) >= (D.study?.passRate ?? 0.8);
export const kenteiLevels = () => isStudy() && units().length
  ? units().map((u) => ({ kyu: u.kyu, unit: u.id, req: {}, topic: { e: u.title, s: u.title, a: u.title } }))
  : D.kentei.levels;
export function ensureStudy() {
  S.study ||= { tests: {}, tasks: [], seeded: {} };
  S.study.steps ||= {}; S.kgi ||= { teacher: [], self: [], parent: [] };
  // プレビュー用：はじめて学習コースを開いたとき、見本のデータ（講師の添削・復習のお知らせ・成長指標）を入れる
  const t = tier(); if (t === 'kids' || S.study.seeded[t] || !units(t).length) return;
  S.study.seeded[t] = true; const u = units(t)[0]; const now = Date.now(), day = 864e5;
  const sample = { junior: ['母に聞くと「人の話を最後まで聞くところ」と言われました。自分では「計画を立てるのが得意」だと思っていたので意外でした。聞く力も、チームで役立つ強みだと気づきました。', '家族の言葉をそのまま書けていて、とても良いです。「聞く力」と「計画する力」はリーダーに必要な組み合わせです。次の単元では、この強みを失敗から立ち直る場面で使ってみましょう。'],
    middle: ['父に聞いた私の強みは「最後までやり切る粘り強さ」であった。自分では「人前で話すこと」が強みだと考えていたため、評価が分かれた。部活動で毎朝の自主練習を2年間続けた事実は、粘り強さの根拠になる。この強みは、時間のかかる研究職や、事業を長く続ける経営者に生かせると考える。', '他者の評価と自己評価を分けて書き、事実を根拠に挙げられています。「続ける力」は複利で成果を大きくする土台です。次の単元では、この力を数字の目標に落とし込んでみてください。'],
    senior: ['地元で農業法人を経営する人物のインタビュー記事を読んだ。軸は「農業を若者が選ぶ仕事にする」ことである。私の「地域に仕事を増やす」という軸と近いが、収益性を先に設計する姿勢は自分に欠けていた視点である。', '情報源と相手の軸を正確に押さえています。「収益性を先に設計する」という気づきは重要です。次は、あなたの軸を実現するために、3年以内に身につける力を1つ具体化してください。'],
    pro: ['判断基準：①顧客の手間を減らすか ②3年で投資を回収できるか ③任せられる人材がいるか。直近の新システム導入は①②を満たすが③が弱く、担当者の育成計画を先に作るべきであった。', '基準が具体的で、実際の判断に当てはめられています。③の弱点を自分で特定できた点が良いです。次の単元で、撤退基準も同じ形式で数値化してください。'] }[t];
  const hello = { junior: '新しいコースへようこそ。分からないことがあれば、ここからいつでも質問してください。単元の実生活ミッションには、毎回コメントを返します。',
    middle: 'ビジネス基礎コースへようこそ。このコースでは、複利の考え方を軸に、お金・社会・会社の仕組みを学びます。実生活ミッションには毎回コメントを返します。質問はいつでも受け付けています。',
    senior: 'ビジネス応用コースへようこそ。各単元は具体的な事例をもとにしたケース演習です。数字で考え、自分の判断を言葉にしてください。添削は通常3日以内にお返しします。',
    pro: '実務コースへようこそ。各単元の実生活ミッションは、ご自身の業務に置き換えて取り組むと効果的です。添削は通常3日以内にお返しします。' }[t];
  S.messages.push({ id: 'ms' + now + t, kid: 'me', tier: t, from: 'teacher', t: now - day, text: hello, read: false });
  S.study.tasks.push({ id: 'tk' + now + t, kid: 'me', tier: t, unit: u.id, text: sample[0], t: now - 7 * day, status: 'checked', sample: true,
    fb: [{ from: 'teacher', text: sample[1], t: now - 6 * day, read: true }] });
  // 単元1は8日前に合格・1日後の復習は済み → 1週間後の復習が今日届く
  S.study.tests[u.id] = { best: 1, tries: 1, last: 1, t: now - 8 * day, passT: now - 8 * day, reviews: [1], hist: [{ t: now - 8 * day, s: 1 }, { t: now - 7 * day, s: 1, review: 1 }], sample: true };
  S.study.steps[u.id] = Object.fromEntries(D.study.steps.map((x) => [x.id, now - 8 * day]));
  // 成長指標の見本（講師の観察：3カ月前と今月）
  const base = { junior: [2, 2, 2, 3, 2, 2, 2, 2, 2, 1, 1, 1], middle: [2, 2, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1], senior: [3, 2, 3, 3, 3, 3, 2, 3, 2, 2, 2, 2], pro: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2] }[t];
  const up = [1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0];
  const v = (arr) => Object.fromEntries(D.study.abilities.map((a, i) => [a.id, Math.min(5, arr[i])]));
  S.kgi.teacher.push({ t: now - 90 * day, tier: t, v: v(base), note: '入会時の観察（見本）' }, { t: now - 3 * day, tier: t, v: v(base.map((x, i) => x + up[i])), note: '自分の考えを理由とともに説明できるようになりました。次は仲間の異なる意見を取り入れ、アイデアを改善してみましょう。' });
}
// 合格記録はパートごと（kids＝ブロンズ／junior＝シルバー／middle＝ゴールド／senior＝プラチナ／pro＝ダイヤモンド）。上のパートに進んでも消えずに積み上がる。
export const passed = (t = tier()) => (S.kenteiPassed[t] ||= {});
function migrateKentei() {
  const k = S.kenteiPassed || {}; if (Object.keys(k).some((x) => /^\d+$/.test(x))) S.kenteiPassed = { [S.settings.tier || 'kids']: k };
}
export function currentKyu(t = tier()) { const p = Object.keys(passed(t)).map(Number); return p.length ? Math.min(...p) : null; }
export const medalOf = (t = tier()) => D.kentei.medals?.[t];
export const totalPassed = () => TIER_ORDER.reduce((a, t) => a + Object.keys(S.kenteiPassed[t] || {}).length, 0);

export function unreadCount() {
  return S.messages.filter((m) => m.kid === 'me' && m.from === 'teacher' && !m.read).length + (S.unreadComments || 0);
}
export const newId = uid;
