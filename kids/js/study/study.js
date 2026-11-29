// 小4以上の「学習コース」の画面（仕様書「CEO KIDS EDUCATION STANDARD 1.0」準拠）。
// 単元は6ステップ：ストーリー → 自分で考える → クイズ・ケース → 自分の言葉で説明 → 実生活ミッション → 振り返り。
// 島・コイン・ゲームは使わず、習熟度・講師とのやり取り・成長指標（12能力）で成長を実感できるようにします。
import { D } from '../data.js';
import { S, Tp, save, reset, tier, TIERS, TIER_ORDER, COURSE, GRADES, gradeIdx, setGrade, units, unitById, testOf, unitPassed,
  currentKyu, totalPassed, yearsIn, forTier, checkProgress, jukou } from '../store.js';
import { guard, toast, celebrate } from '../fx.js';
import { esc, fmt, fmtFull } from '../util.js';
import { J, pct, PASS, md, mName, val, bar, medal, card, h, DAY, sr, myTasks, nextUnit, mastery, TASK_STATUS, abilityName, worldName,
  stepsOf, order, reviewsDue, reviewLabel, kgiLatest, kgiFirst } from './common.js';
import { lab, money, biz, present, compound } from './lab.js';
import { changePassword } from '../login.js';

const STEP = () => D.study.steps;
function unitState(u) {
  const t = testOf(u.id); const st = stepsOf(u.id); const done = STEP().filter((s) => st[s.id]).length;
  const fbNew = myTasks(u.id).some((k) => k.fb?.some((f) => !f.read));
  if (unitPassed(u.id)) return { label: `合格 ${pct(t.best)}・${done}/6ステップ`, cls: 'mint', fbNew, done };
  if (t || done) return { label: `学習中・${done}/6ステップ${t ? `・テスト最高 ${pct(t.best)}` : ''}`, cls: 'egg', fbNew, done };
  return { label: '未学習', cls: 'cream', fbNew, done };
}

// ---------------- ホーム ----------------
function home(el) {
  const nu = nextUnit(); const m = mastery(); const cur = currentKyu(); const due = reviewsDue();
  const fb = myTasks().flatMap((k) => (k.fb || []).map((f) => ({ ...f, k }))).sort((a, b) => b.t - a.t)[0];
  const msg = sr(S.messages).filter((x) => x.from === 'teacher').sort((a, b) => b.t - a.t)[0];
  // 週間の進捗（直近7日に学習した日）
  const acts = [...Object.values(S.study.tests).flatMap((r) => (r.hist || []).map((x) => x.t)), ...myTasks().map((k) => k.t), ...sr(S.reflections).map((r) => r.t),
    ...Object.values(S.study.steps).flatMap((s) => Object.values(s).filter((v) => typeof v === 'number'))];
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - i)); const a = d.getTime(); return { d, on: acts.some((t) => t >= a && t < a + DAY) }; });
  const wk = ['日', '月', '火', '水', '木', '金', '土'];
  const world = Object.keys(D.study.worlds).map((w) => { const us = units().filter((u) => u.world === w); return { w, n: us.filter((u) => unitPassed(u.id)).length, total: us.length }; });
  const today = due[0] ? { title: `${reviewLabel(due[0].d)}：${esc(due[0].u.title)}`, lead: J('前に学んだことを思い出すと、記憶が長持ちします（3問・約3分）。', '想起練習：一定期間後に思い出すことで、知識が定着する（3問・約3分）。'), href: `#/review/${due[0].u.id}`, btn: '復習する' }
    : nu ? { title: esc(nu.mission.prompt), lead: `${nu.kyu}級「${esc(nu.title)}」の実生活ミッション`, href: `#/learn/${nu.id}`, btn: J('単元を開く', '単元を開く') } : null;
  const hour = new Date().getHours();
  const hello = tier() === 'pro' ? 'お疲れさまです' : hour < 11 ? 'おはようございます' : hour < 18 ? 'こんにちは' : 'こんばんは';
  el.innerHTML = `${h(`${esc(S.profile.nickname)}さん、${hello}`, `${COURSE[tier()]}（${TIERS[tier()]}）・在籍${yearsIn()}年目`)}
  ${today ? card(`<p class="eyebrow">今日の挑戦</p><h2>${today.title}</h2><p class="muted">${today.lead}</p><a class="kbtn wide" href="${today.href}">${today.btn}</a>`, 'egg') : ''}
  <div class="sgrid">
    ${card(`<p class="eyebrow">週間の進捗</p><div class="week">${days.map(({ d, on }) => `<span class="${on ? 'on' : ''}"><i></i><small>${wk[d.getDay()]}</small></span>`).join('')}</div>
      <p class="muted" style="margin:8px 0 0">${days.filter((x) => x.on).length}日 学習しました</p>`)}
    ${card(`<p class="eyebrow">習熟度</p><div class="big">${m.n}<small> / ${m.total} 単元</small></div>${bar(m.rate, md().color)}<p class="muted" style="margin:6px 0 0">${medal(tier(), 22)} ${mName()}${cur ? ` ${cur}級` : '・未取得'}</p>`)}
  </div>
  ${due.length > 1 ? card(`<p class="eyebrow">復習（想起練習）</p><ul class="todo">${due.map(({ u, d }) => `<li><a href="#/review/${u.id}"><span>○</span>${reviewLabel(d)}：${esc(u.title)}</a></li>`).join('')}</ul>`) : ''}
  ${card(`<div class="row between"><h2 style="margin:0">学習ワールド</h2><a class="kbtn small sub" href="#/learn">すべての単元</a></div>
    <div class="worlds">${world.map(({ w, n, total }) => `<a href="#/learn/w-${w}" class="world w-${w}"><b>${esc(worldName(w))}</b><small>${n}/${total}</small></a>`).join('')}</div>`)}
  ${nu ? card(`<p class="eyebrow">${J('次に学ぶ単元', '次の単元')}</p><h2>${nu.month}月のテーマ「${esc(nu.theme)}」　${nu.kyu}級 ${esc(nu.title)}</h2><p>${esc(nu.goal)}</p>
    <a class="kbtn sub wide" href="#/learn/${nu.id}">${J('学習を始める', '学習を続ける')}</a>`) : card(`<h2>全12単元に合格しました</h2><p>${J('発表スタジオで、1年間の成果を講師に発表しましょう。', '発表スタジオから、成果発表・事業提案を提出する。')}</p>`, 'mint')}
  ${card(`<div class="row between"><h2 style="margin:0">講師から</h2><a class="kbtn small sub" href="#/coach">すべて見る</a></div>
    ${fb ? `<div class="fb"><small>${esc(unitById(fb.k.unit)?.title || '発表スタジオ')}へのコメント・${fmt(fb.t)}</small><p>${esc(fb.text)}</p></div>` : ''}
    ${msg ? `<div class="fb"><small>メッセージ・${fmt(msg.t)}</small><p>${esc(msg.text)}</p></div>` : ''}
    ${!fb && !msg ? `<p class="muted">実生活ミッションを提出すると、講師からコメントが届きます。</p>` : ''}`, 'sky')}`;
}

// ---------------- 学習（単元一覧） ----------------
function learn(el, sub) {
  if (sub && !sub.startsWith('w-')) return unitPage(el, sub);
  const w = sub?.slice(2); const m = mastery();
  const list = units().filter((u) => !w || u.world === w);
  el.innerHTML = `${h('学習', J('毎月1つのテーマを、6つのステップで学びます。確認テスト（クイズ）で80%以上を取ると、その級に合格します。', '月別12テーマを6ステップで学ぶ。クイズ・ケースで80%以上を取ると級を認定する。'))}
  ${card(`<div class="row between"><b>習熟度 ${m.n} / ${m.total}</b><span>${pct(m.rate)}</span></div>${bar(m.rate, md().color)}
    <div class="steps6">${STEP().map((s, i) => `<span><b>${i + 1}</b>${esc(s.name)}<small>${s.min}分</small></span>`).join('')}</div>`)}
  <div class="chips"><a href="#/learn" class="${w ? '' : 'on'}">すべて</a>${Object.keys(D.study.worlds).map((k) => `<a href="#/learn/w-${k}" class="${w === k ? 'on' : ''}">${esc(worldName(k))}</a>`).join('')}</div>
  <ol class="ulist">${list.map((u) => { const st = unitState(u); return `<li><a class="kcard ${st.cls}" href="#/learn/${u.id}">
    <span class="kyu">${u.month}月<br><small>${u.kyu}級</small></span><span class="tx"><small class="muted">${esc(u.theme)}・${esc(worldName(u.world))}</small><b>${esc(u.title)}</b><small>${st.label}${st.fbNew ? '・<em>講師から新しいコメント</em>' : ''}</small></span><span aria-hidden="true">›</span></a></li>`; }).join('')}</ol>
  ${card(`<h2>ケース教材</h2><p class="muted">${J('起業家の話や、失敗から学んだ例を読めます。', '意思決定ケース、経営者の事例、失敗事例を読み、学びを実際の場面に当てはめる。')}</p><a class="kbtn sub" href="#/cases">ケース教材を開く</a>`)}`;
}

// ---------------- 単元ページ（6ステップ） ----------------
function quizHtml(u, cls = 'quiz') {
  return `<form class="${cls}">${u.quiz.map((q, n) => `<fieldset><legend>Q${n + 1}. ${esc(q.q)}</legend>${order(q).map((c) => `<label class="opt"><input type="radio" name="q${n}" value="${c}"> ${esc(q.choices[c])}</label>`).join('')}<div class="why" hidden></div></fieldset>`).join('')}
    <button class="kbtn wide" type="submit">採点する</button></form><div class="qres" aria-live="polite"></div>`;
}
function grade(el, u) {
  const f = el.querySelector('form.quiz');
  const ans = u.quiz.map((_, n) => f.querySelector(`[name=q${n}]:checked`)?.value);
  if (ans.some((a) => a == null)) { el.querySelector('.qres').innerHTML = `<p class="warnline">すべての問題に答えてから採点してください。</p>`; return null; }
  let ok = 0;
  u.quiz.forEach((q, n) => { const right = +ans[n] === q.answer; if (right) ok++; const w = f.querySelectorAll('.why')[n]; w.hidden = false;
    w.className = `why ${right ? 'good' : 'bad'}`; w.innerHTML = `<b>${right ? '正解' : `不正解（正解：${esc(q.choices[q.answer])}）`}</b> ${esc(q.why)}`; });
  return { ok, score: ok / u.quiz.length };
}
const taskHtml = (k) => `<div class="task"><div class="row between"><small>${fmtFull(k.t)} 提出</small><span class="tag ${TASK_STATUS[k.status]?.[1] || ''}">${TASK_STATUS[k.status]?.[0] || ''}</span></div>
  <p class="ans">${esc(k.text)}</p>${(k.fb || []).map((f) => `<div class="fb"><small>講師・${fmt(f.t)}</small><p>${esc(f.text)}</p></div>`).join('')}${k.sample ? '<small class="muted">（プレビュー用の見本です）</small>' : ''}</div>`;

function unitPage(el, id) {
  id = id.split('#')[0];
  const us = units(); const i = us.findIndex((u) => u.id === id); const u = us[i];
  if (!u) { location.hash = '#/learn'; return; }
  const t = testOf(u.id); const st = stepsOf(u.id); const tasks = myTasks(u.id);
  tasks.forEach((k) => k.fb?.forEach((f) => { if (!f.read) { f.read = true; S.unreadComments = Math.max(0, (S.unreadComments || 0) - 1); } })); save();
  const Q = D.content.reflectQ?.[tier()] || D.content.reflectQ.junior;
  const myRefl = sr(S.reflections).filter((r) => r.unit === u.id).sort((a, b) => b.t - a.t);
  const res = (D.research?.items || []).filter((r) => u.research.includes(r.id));
  const sec = (n, sid, body, cls = '') => { const s = STEP()[n]; return card(`<div class="stephead"><span class="no ${st[sid] ? 'done' : ''}">${st[sid] ? '✓' : n + 1}</span><h2 id="s-${sid}">${esc(s.name)}</h2><small>${s.min}分</small></div>${body}`, cls); };
  el.innerHTML = `<a class="back" href="#/learn">← 単元一覧</a>
  ${h(`${u.kyu}級　${esc(u.title)}`, `${u.month}月のテーマ「${esc(u.theme)}」・学習ワールド「${esc(worldName(u.world))}」<br>学習目標：${esc(u.goal)}`)}
  <div class="tagrow">${u.abilities.map((a) => `<span class="tag">${a} ${esc(abilityName(a))}</span>`).join('')}</div>
  ${sec(0, 'story', `<p class="story">${esc(u.story)}</p><h3>この単元のポイント</h3><ol class="points">${u.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
    ${st.story ? '' : '<button class="kbtn sub small read">読みました</button>'}`)}
  ${sec(1, 'think', `<p>${esc(u.think)}</p><textarea class="kin think" rows="3" maxlength="400">${esc(st.thinkText || '')}</textarea><button class="kbtn sub small saveThink">保存</button>`)}
  ${sec(2, 'quiz', `<p class="muted" style="margin-top:0">全${u.quiz.length}問・${pct(PASS())}以上で${mName()} ${u.kyu}級に合格${t ? `・これまでの最高 ${pct(t.best)}（${t.tries}回）` : ''}</p>${quizHtml(u)}`, 'sky')}
  ${sec(3, 'explain', `<p>${esc(u.explain)}</p><textarea class="kin explain" rows="4" maxlength="800">${esc(st.explainText || '')}</textarea><button class="kbtn sub small saveExplain">保存</button>
    <p class="muted" style="margin:6px 0 0">${J('人に説明できると、本当に理解できたことになります。', '自分の言葉で説明することで、理解の抜けに気づける。')}</p>`)}
  ${sec(4, 'mission', `<p id="task"><b>${esc(u.mission.prompt)}</b></p><ul class="hints">${u.mission.hints.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <textarea class="kin mission" rows="6" maxlength="1200" placeholder="${J('やってみた結果を書いてください（本名・学校名・連絡先は書かないでください）', '実施した結果を記入する（個人情報や実在の取引先名は記載しないこと）')}"></textarea>
    <button class="kbtn wide send">講師に提出</button>${tasks.map(taskHtml).join('')}`, 'egg')}
  ${sec(5, 'reflect', `${Q.map((q, n) => `<label class="field"><span>${n + 1}. ${esc(Tp(q.l))}</span><textarea class="kin" rows="2" data-k="${q.k}" maxlength="300"></textarea></label>`).join('')}
    <button class="kbtn sub sendR">振り返りを提出</button>${myRefl.map((r) => `<div class="task"><small>${fmt(r.t)}</small>${Q.map((q) => r[q.k] ? `<p class="ans" style="margin:2px 0">${esc(r[q.k])}</p>` : '').join('')}${(r.comments || []).map((c) => `<div class="fb"><small>講師</small><p>${esc(c.text)}</p></div>`).join('')}</div>`).join('')}`)}
  ${res.length ? `<details class="case research"><summary>この単元の根拠となる研究・基準（${res.length}件）</summary><ul>${res.map((r) => `<li><b>${esc(r.id)}</b> ${esc(r.source)}｜${esc(r.title)}（区分${esc(r.grade)}）</li>`).join('')}</ul><small class="muted">正式公開前に専門家の監修と原著確認を行います。</small></details>` : ''}
  <div class="row between" style="margin-top:12px">${i > 0 ? `<a class="kbtn sub small" href="#/learn/${us[i - 1].id}">← 前の単元</a>` : '<span></span>'}${i < us.length - 1 ? `<a class="kbtn sub small" href="#/learn/${us[i + 1].id}">次の単元 →</a>` : ''}</div>`;
  if (location.hash.endsWith('#task')) el.querySelector('#task').scrollIntoView();
  const mark = (sid, extra = {}) => { Object.assign(st, extra); st[sid] = st[sid] || Date.now(); save(); };
  el.querySelector('.read')?.addEventListener('click', () => { mark('story'); unitPage(el, id); });
  el.querySelector('.saveThink').onclick = async () => { const v = val(el, '.think'); if (!v) return; if (!(await guard(v, '自分で考える'))) return; mark('think', { thinkText: v }); toast('保存しました。'); unitPage(el, id); };
  el.querySelector('.saveExplain').onclick = async () => { const v = val(el, '.explain'); if (!v) return; if (!(await guard(v, '自分の言葉で説明'))) return; mark('explain', { explainText: v }); toast('保存しました。'); unitPage(el, id); };
  el.querySelector('form.quiz').onsubmit = async (e) => {
    e.preventDefault(); const g = grade(el, u); if (!g) return;
    const was = unitPassed(u.id);
    const rec = S.study.tests[u.id] ||= { best: 0, tries: 0, hist: [] };
    rec.tries++; rec.last = g.score; rec.best = Math.max(rec.best, g.score); rec.t = Date.now(); rec.hist.push({ t: Date.now(), s: g.score });
    if (g.score >= PASS() && !rec.passT) { rec.passT = Date.now(); rec.reviews = []; }
    mark('quiz');
    el.querySelector('.qres').innerHTML = `<div class="kcard ${g.score >= PASS() ? 'mint' : 'peach'}" style="box-shadow:none"><b>${g.ok} / ${u.quiz.length} 問正解（${pct(g.score)}）</b><p style="margin:4px 0 0">${g.score >= PASS()
      ? (was ? '合格済みの単元です。復習できました。' : `合格です。${mName()} ${u.kyu}級に認定されました。1日後・1週間後・1カ月後に復習のお知らせが届きます。`)
      : J('解説を読んで、もう一度挑戦しましょう。何度でも受けられます。', '解説を確認し、再受験せよ。受験回数に制限はない。')}</p></div>`;
    const got = checkProgress(); if (got.length) await celebrate(got, D);
    document.dispatchEvent(new CustomEvent('kids:update'));
  };
  el.querySelector('.send').onclick = async () => {
    const v = val(el, '.mission'); if (v.length < 10) { toast('10文字以上で記入してください'); return; }
    if (!(await guard(v, '実生活ミッション'))) return;
    S.study.tasks.push({ id: 'tk' + Date.now(), kid: 'me', tier: tier(), unit: u.id, text: v, t: Date.now(), status: 'submitted', fb: [] }); mark('mission');
    toast('提出しました。講師の添削をお待ちください。'); unitPage(el, id);
  };
  el.querySelector('.sendR').onclick = async () => {
    const d = Object.fromEntries([...el.querySelectorAll('[data-k]')].map((x) => [x.dataset.k, x.value.trim()]));
    if (!Object.values(d).some(Boolean)) return; if (!(await guard(Object.values(d), '振り返り'))) return;
    S.reflections.push({ id: 'rf' + Date.now(), kid: 'me', tier: tier(), unit: u.id, t: Date.now(), stamp: '', ...d, comments: [] }); mark('reflect');
    toast('提出しました。'); unitPage(el, id);
  };
}

// ---------------- 復習（想起練習） ----------------
function review(el, id) {
  const u = units().find((x) => x.id === id); if (!u) { location.hash = '#/home'; return; }
  const due = reviewsDue().find((x) => x.u.id === id);
  el.innerHTML = `<a class="back" href="#/home">← ホーム</a>${h(`${due ? reviewLabel(due.d) : '復習'}：${esc(u.title)}`, J('教科書を見ずに、思い出して答えてみましょう。思い出す練習をすると、記憶が長持ちします。', '資料を見ずに答えよ。時間をおいて思い出す練習（想起練習）は、知識の定着に効果的とされる。'))}
  ${card(quizHtml(u), 'sky')}`;
  el.querySelector('form.quiz').onsubmit = (e) => {
    e.preventDefault(); const g = grade(el, u); if (!g) return;
    const rec = S.study.tests[u.id]; rec.hist.push({ t: Date.now(), s: g.score, review: due?.d || 0 });
    if (due) (rec.reviews ||= []).push(due.d); save();
    el.querySelector('.qres').innerHTML = `<div class="kcard ${g.score >= PASS() ? 'mint' : 'peach'}" style="box-shadow:none"><b>${g.ok} / ${u.quiz.length} 問正解</b><p style="margin:4px 0 0">${g.score >= PASS() ? 'しっかり覚えています。' : J('忘れていたところを、単元のポイントで見直しましょう。', '要点を見直し、理解を補強する。')}</p><a class="kbtn small sub" href="#/learn/${u.id}">単元を開く</a></div>`;
  };
}

// ---------------- 講師とのやり取り ----------------
function coach(el) {
  const tasks = myTasks(); const ms = sr(S.messages).sort((a, b) => a.t - b.t);
  ms.forEach((m) => { if (m.from === 'teacher') m.read = true; }); tasks.forEach((k) => k.fb?.forEach((f) => { f.read = true; })); S.unreadComments = 0; save();
  el.innerHTML = `${h('講師とのやり取り', J(`担当：${esc(S.teacher)}。ミッションへのコメントや、分からないことの質問ができます。やりとりは講師とあなただけが見られます。`, `担当講師：${esc(S.teacher)}。実生活ミッション・発表の添削と、質問への回答はここに届きます（講師と本人のみ閲覧可）。`))}
  ${card(`<h2>講師に質問する</h2><label class="field"><span>関連する単元</span><select class="kin unit"><option value="">指定なし</option>${units().map((u) => `<option value="${u.id}">${u.kyu}級 ${esc(u.title)}</option>`).join('')}</select></label>
    <label class="field"><span>質問の内容</span><textarea class="kin q" rows="3" maxlength="400"></textarea></label><button class="kbtn ask">送信</button>
    <ul class="thread">${ms.slice(-8).map((m) => `<li class="${m.from}"><small>${m.from === 'teacher' ? '講師' : 'あなた'}・${fmt(m.t)}</small><p>${esc(m.text)}</p></li>`).join('')}</ul>`, 'sky')}
  ${card(`<h2>提出物と添削</h2>${tasks.length ? tasks.map((k) => { const u = unitById(k.unit); return `<div class="task"><b>${u ? `${u.kyu}級 ${esc(u.title)}` : '発表スタジオ'}</b>${taskHtml(k).replace('<div class="task">', '<div>')}${u ? `<a class="kbtn small sub" href="#/learn/${k.unit}#task">この単元を開く</a>` : ''}</div>`; }).join('') : '<p class="muted">まだ提出物はありません。</p>'}`)}`;
  el.querySelector('.ask').onclick = async () => {
    const q = val(el, '.q'); if (!q) return; if (!(await guard(q, '講師への質問'))) return;
    const un = unitById(el.querySelector('.unit').value);
    S.messages.push({ id: 'ms' + Date.now(), kid: 'me', tier: tier(), from: 'kid', t: Date.now(), text: un ? `【${un.kyu}級 ${un.title}】${q}` : q, read: true }); save();
    toast('送信しました。'); coach(el);
  };
}

// ---------------- 成長（MY GROWTH）：成長指標・修了記録・ポートフォリオ ----------------
function growth(el) {
  const A = D.study.abilities; const K = D.study.kgi;
  const tl = kgiLatest('teacher'), tf = kgiFirst('teacher'), sl = kgiLatest('self'), pl = kgiLatest('parent');
  const m = mastery();
  const shelf = TIER_ORDER.map((t) => ({ t, n: Object.keys(S.kenteiPassed[t] || {}).length, c: currentKyu(t) }));
  const lv = (x, a) => x?.v?.[a] || 0;
  el.innerHTML = `${h('成長の記録', J('12の力が、前の自分と比べてどれだけ伸びたかを確かめます。人と比べるものではありません。', '12能力の成長を、過去の自分と比べて確認する。他者との比較や順位づけは行わない。'))}
  ${card(`<h2>12の力（成長指標）</h2><p class="muted" style="margin-top:0">5段階：${K.map((k, i) => `${i + 1} ${esc(k)}`).join('／')}<br>${tl ? `講師の評価 ${fmt(tl.t)}${tf && tf !== tl ? `（はじめの評価 ${fmt(tf.t)} と比較）` : ''}` : '講師の評価はまだありません。'}</p>
    <div class="kgi">${A.map((a) => { const now = lv(tl, a.id), first = lv(tf, a.id), self = lv(sl, a.id), par = lv(pl, a.id); return `<div class="kgirow"><span class="nm"><b>${a.id}</b> ${esc(a.name)}<small>${esc(a.desc)}</small></span>
      <span class="lv">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= now ? 'on' : ''} ${n <= first ? 'was' : ''}"></i>`).join('')}</span><span class="nums">${now || '—'}${first && now > first ? `<em>+${now - first}</em>` : ''}<small>本人${self || '—'}・保護者${par || '—'}</small></span></div>`; }).join('')}</div>
    <p class="muted" style="margin:8px 0 0"><i class="kgi-legend on"></i> 現在（講師）<i class="kgi-legend was"></i> はじめ</p>`)}
  ${card(`<h2>${J('自分で振り返る', '自己評価')}</h2><p class="muted" style="margin-top:0">${J('今の自分に一番近いものを選びましょう。', '現在の自分に最も近い段階を選ぶ。')}</p>
    <div class="selfk">${A.map((a) => `<label><span>${a.id} ${esc(a.name)}</span><select class="kin" data-a="${a.id}"><option value="">—</option>${K.map((k, i) => `<option value="${i + 1}" ${lv(sl, a.id) === i + 1 ? 'selected' : ''}>${i + 1} ${esc(k)}</option>`).join('')}</select></label>`).join('')}</div>
    <button class="kbtn sub saveSelf">自己評価を記録</button>`, 'sky')}
  ${card(`<h2>メダルと級</h2><p class="muted" style="margin-top:0">在籍${yearsIn()}年目・合格した級の合計 ${totalPassed()}・このコース ${m.n}/${m.total}</p>
    <div class="sgrid4">${shelf.map(({ t, n, c }) => `<div class="medalbox ${t === tier() ? 'cur' : ''}" style="background:${md(t).bg};--mc:${md(t).color}">${medal(t, 40)}<b>${mName(t)}</b><small>${esc(TIERS[t])}</small><small>${n ? `最高 ${c}級（${n}/12）` : (t === tier() ? '挑戦中' : '—')}</small></div>`).join('')}</div>`)}
  ${card(`<h2>単元ごとの習熟度</h2><div class="table-wrap"><table class="stable"><thead><tr><th>月</th><th>単元</th><th>ステップ</th><th>最高点</th><th>復習</th></tr></thead><tbody>
    ${units().map((u) => { const t = testOf(u.id); const s = stepsOf(u.id); return `<tr><td>${u.month}月</td><td><a href="#/learn/${u.id}">${esc(u.title)}</a></td><td>${STEP().filter((x) => s[x.id]).length}/6</td><td>${t ? `${unitPassed(u.id) ? '✓ ' : ''}${pct(t.best)}` : '—'}</td><td>${t?.reviews?.length ? `${t.reviews.length}/3` : '—'}</td></tr>`; }).join('')}</tbody></table></div>`)}
  ${card(`<h2>ポートフォリオ</h2><ul class="klist">
    <li><div class="tx"><b>提出物（ミッション・発表）</b><small>${myTasks().length}件</small></div><a class="kbtn small sub" href="#/coach">見る</a></li>
    <li><div class="tx"><b>事業企画（ビジネスラボ）</b><small>${sr(S.ideas).length}件</small></div><a class="kbtn small sub" href="#/biz">見る</a></li>
    <li><div class="tx"><b>目標・振り返り・失敗の記録</b><small>${sr(S.reflections).length + sr(S.failuresMine.map((f) => ({ ...f, kid: 'me' }))).length}件</small></div><a class="kbtn small sub" href="#/grow">見る</a></li></ul>`)}
  ${card(`<h2>合格証</h2>${totalPassed() ? [...TIER_ORDER].reverse().flatMap((t) => Object.keys(S.kenteiPassed[t] || {}).map(Number).sort((a, b) => a - b).map((k) => `<div class="certs" style="border-color:${md(t).color};background:${md(t).bg}"><small>CEOキッズ検定・${esc(TIERS[t])}</small><b style="color:${md(t).color}">${mName(t)} ${k}級 合格</b><small>${esc(S.profile.nickname)}・${new Date(S.kenteiPassed[t][k]).toLocaleDateString('ja-JP')}・サンプル</small></div>`)).join('') : '<p class="muted">クイズ・ケースに合格すると表示されます。</p>'}`)}
  <p class="muted center">成長指標（KGI・仮称）は心理検査や人格の優劣判定には使いません。本番の検定は教室で実施します。</p>`;
  el.querySelector('.saveSelf').onclick = () => {
    const v = Object.fromEntries([...el.querySelectorAll('[data-a]')].filter((s) => s.value).map((s) => [s.dataset.a, +s.value]));
    if (!Object.keys(v).length) return; (S.kgi.self ||= []).push({ t: Date.now(), tier: tier(), v }); save(); toast('記録しました。'); growth(el);
  };
}

// ---------------- 自己育成ノート（目標・振り返り・失敗） ----------------
function grow(el) {
  const Q = D.content.reflectQ?.[tier()] || D.content.reflectQ.junior;
  const refl = sr(S.reflections).sort((a, b) => b.t - a.t).slice(0, 8);
  const F = S.future;
  el.innerHTML = `<a class="back" href="#/record">← 成長の記録</a>${h('自己育成ノート', J('目標、振り返り、失敗から学んだことを書きためましょう。講師からアドバイスが届きます。', '目標・振り返り・失敗の記録。学びを行動に変えるためのノートである。講師がフィードバックする。'))}
  ${card(`<h2>${J('目標', '目標設定')}</h2>${[['y10', J('10年後になりたい姿', '10年後のありたい姿')], ['y3', J('3年後の目標', '3年後の目標（数値を含めて）')], ['now', J('今年やること', '今年の重点行動（期限つき）')]].map(([k, l]) => `<label class="field"><span>${l}</span><textarea class="kin goal" rows="2" data-g="${k}" maxlength="200">${esc(F[k]?.text || '')}</textarea></label>`).join('')}
    <button class="kbtn sub saveG">保存</button>`)}
  ${card(`<h2>${J('振り返り', '授業後レポート')}</h2><p class="muted" style="margin-top:0">${J('単元の中でも振り返りを書けます。ここでは授業全体について書きましょう。', '単元ごとの振り返りは、各単元の6ステップ目でも提出できる。')}</p>
    ${Q.map((q, n) => `<label class="field"><span>${n + 1}. ${esc(Tp(q.l))}</span><textarea class="kin" rows="2" data-k="${q.k}" maxlength="300"></textarea></label>`).join('')}
    <button class="kbtn sendR">提出</button>
    <ul class="klist">${refl.map((r) => `<li><div class="tx"><small>${fmt(r.t)}${r.unit ? `・${esc(unitById(r.unit)?.title || '')}` : ''}</small>${Q.map((q) => r[q.k] ? `<span>${esc(r[q.k])}</span>` : '').join('')}${(r.comments || []).map((c) => `<div class="fb"><small>講師</small><p>${esc(c.text)}</p></div>`).join('')}</div></li>`).join('')}</ul>`, 'sky')}
  ${card(`<h2>${J('失敗から学んだこと', '失敗の記録と学び')}</h2>
    <label class="field"><span>${J('何がうまくいかなかった？', '事実（何が起きたか）')}</span><input class="kin" data-f="story" maxlength="120"></label>
    <label class="field"><span>${J('次はどうする？', '原因と次の対策')}</span><input class="kin" data-f="learn" maxlength="120"></label>
    <button class="kbtn sub sendF">記録</button>
    <ul class="klist">${sr(S.failuresMine.map((f) => ({ ...f, kid: 'me' }))).slice(0, 5).map((f) => `<li><div class="tx"><b>${esc(f.story)}</b><small>→ ${esc(f.learn)}・${fmt(f.t)}</small></div></li>`).join('')}</ul>`, 'peach')}`;
  el.querySelector('.sendR').onclick = async () => {
    const d = Object.fromEntries([...el.querySelectorAll('[data-k]')].map((x) => [x.dataset.k, x.value.trim()]));
    if (!Object.values(d).some(Boolean)) return; if (!(await guard(Object.values(d), '授業後レポート'))) return;
    S.reflections.push({ id: 'rf' + Date.now(), kid: 'me', tier: tier(), t: Date.now(), stamp: '', ...d, comments: [] }); save(); toast('提出しました。'); grow(el);
  };
  el.querySelector('.saveG').onclick = async () => {
    const g = [...el.querySelectorAll('[data-g]')]; if (!(await guard(g.map((x) => x.value), '目標'))) return;
    g.forEach((x) => { S.future[x.dataset.g] = { icon: '', text: x.value.trim() }; }); save(); toast('保存しました。');
  };
  el.querySelector('.sendF').onclick = async () => {
    const story = val(el, '[data-f=story]'), learnTxt = val(el, '[data-f=learn]'); if (!story) return;
    if (!(await guard([story, learnTxt], '失敗の記録'))) return;
    S.failuresMine.unshift({ story, learn: learnTxt, tier: tier(), t: Date.now() }); save(); grow(el);
  };
}

// ---------------- ケース教材 ----------------
function cases(el, sub) {
  const R = D.content.rolemodels.filter(forTier); const F = D.content.failures.filter(forTier);
  const C = D.missions.missions.filter((x) => x.type === 'story' && forTier(x));
  if (sub) { const c = C.find((x) => x.id === sub); if (c) return storyCase(el, c); }
  el.innerHTML = `<a class="back" href="#/learn">← 学習</a>${h('ケース教材', J('実際にありそうな場面で、学んだことを使って考えます（登場人物はすべて架空です）。', '意思決定ケース・経営者の事例・失敗事例（いずれも架空のサンプル）。'))}
  ${C.length ? card(`<h2>${J('考えるケース', '意思決定ケース')}</h2><ul class="klist">${C.map((c) => `<li><div class="tx"><b>${esc(Tp(c.title))}</b><small>${esc(Tp(c.lead))}</small></div><a class="kbtn small" href="#/cases/${c.id}">取り組む</a></li>`).join('')}</ul>`, 'sky') : ''}
  ${card(`<h2>${J('起業家・経営者の話', '経営者の事例')}</h2>${R.map((r) => `<details class="case"><summary>${esc(Tp(r.who))}</summary><dl><dt>背景</dt><dd>${esc(Tp(r.child))}</dd><dt>転機</dt><dd>${esc(Tp(r.turn))}</dd><dt>行動</dt><dd>${esc(Tp(r.learn))}</dd><dt>ひとこと</dt><dd>「${esc(Tp(r.word))}」</dd></dl></details>`).join('')}`)}
  ${card(`<h2>失敗事例</h2>${F.map((f) => `<details class="case"><summary>${esc(Tp(f.title))}</summary><dl><dt>何が起きたか</dt><dd>${esc(Tp(f.story))}</dd><dt>学び</dt><dd>${esc(Tp(f.learn))}</dd></dl></details>`).join('')}`, 'peach')}`;
}
function storyCase(el, c) {
  const draw = (id) => {
    const n = c.nodes[id];
    el.innerHTML = `<a class="back" href="#/cases">← ケース教材</a>${h(esc(Tp(c.title)), esc(Tp(c.lead)))}
    ${card(`<p>${esc(n.text)}</p>${n.end ? `<p class="muted">別の選択をした場合の結果も確認してみましょう。</p><button class="kbtn sub again">最初から考え直す</button>`
      : n.choices.map((ch, i) => `<button class="kbtn wide ${i ? 'sub' : ''} ch" data-to="${ch.to}" style="margin:0 0 8px">${esc(ch.label)}</button>`).join('')}`, n.end ? 'mint' : 'sky')}`;
    el.querySelectorAll('.ch').forEach((b) => b.onclick = () => draw(b.dataset.to));
    el.querySelector('.again')?.addEventListener('click', () => draw(c.start));
  };
  draw(c.start);
}

// ---------------- アカウント ----------------
function account(el) {
  const gi = gradeIdx();
  el.innerHTML = `${h('アカウント', '')}
  ${card(`<h2>会員情報</h2><table class="stable"><tbody>
      <tr><th>名前</th><td>${esc(S.member?.name || '')}</td></tr><tr><th>会員番号</th><td>${esc(S.member?.no || '')}</td></tr>
      <tr><th>学年</th><td>${GRADES[gi] ?? ''}（${COURSE[tier()]}）</td></tr><tr><th>男女</th><td>${esc(S.member?.gender || '')}</td></tr>
      <tr><th>受講コース</th><td>${esc(S.member?.course || '')}</td></tr><tr><th>教室</th><td>${esc(S.classroom)}</td></tr>${jukou()?.total ? `<tr><th>受講回数</th><td>${jukou().done} / ${jukou().total}${jukou().unit}（残り${jukou().left}${jukou().unit}）</td></tr>` : ''}</tbody></table>
    <p class="muted">${J('登録内容は本部が管理しています。学年は毎年4月1日に自動で上がり、学年に合ったコースに切り替わります。', '登録内容は本部が管理している。学年は毎年4月1日に自動で上がり、学年に合ったコースに切り替わる。')}</p>`)}
  ${card(`<label class="field"><span>表示名（ニックネーム）</span><input class="kin nick" maxlength="12" value="${esc(S.profile.nickname)}"></label>
    <label class="field"><span>興味のあること（MY PROFILE）</span><input class="kin interest" maxlength="60" value="${esc(S.profile.interest || '')}"></label>
    <button class="kbtn save">保存</button>`)}
  ${card(`<div class="row" style="gap:8px;flex-wrap:wrap"><button class="kbtn sub small chpw">パスワードを変更</button><button class="kbtn sub small logout">ログアウト</button></div>
    <p class="muted">プレビューのデータは、この端末のブラウザの中だけに保存されています。</p><button class="kbtn sub small reset">サンプルの最初の状態に戻す</button>`, 'cream')}`;
  el.querySelector('.save').onclick = async () => {
    const nick = val(el, '.nick'); const it = val(el, '.interest'); if (!nick) return; if (!(await guard([nick, it], 'プロフィール'))) return;
    S.profile.nickname = nick; S.profile.interest = it; save(); toast('保存しました。'); document.dispatchEvent(new CustomEvent('kids:update'));
  };
  el.querySelector('.reset').onclick = () => { reset(); document.dispatchEvent(new CustomEvent('kids:settings')); location.hash = '#/home'; };
  el.querySelector('.logout').onclick = () => document.dispatchEvent(new CustomEvent('kids:logout'));
  el.querySelector('.chpw').onclick = () => changePassword(() => { location.hash = '#/account'; document.dispatchEvent(new CustomEvent('kids:settings')); }, false);
}

const R = (render) => ({ render });
export const STUDY_ROUTES = { home: R(home), learn: R(learn), review: R(review), coach: R(coach), record: R(growth), grow: R(grow), cases: R(cases), account: R(account),
  lab: R(lab), money: R(money), biz: R(biz), present: R(present), compound: R(compound) };
export const STUDY_TABS = [['home', 'map', 'ホーム'], ['learn', 'book', '学習'], ['lab', 'jar', 'ラボ'], ['coach', 'letter', '講師'], ['record', 'star', '成長']];
export const studyTitle = { home: 'ホーム', learn: '学習', review: '復習', coach: '講師とのやり取り', record: '成長の記録', grow: '自己育成ノート', cases: 'ケース教材', account: 'アカウント',
  lab: 'ラボ', money: 'マネーラボ', biz: 'ビジネスラボ', present: '発表スタジオ', compound: '複利ラボ' };
export const studyTabOf = { review: 'home', cases: 'learn', grow: 'record', money: 'lab', biz: 'lab', present: 'lab', compound: 'lab', account: '' };
