// 小4以上の「学習コース」の画面。島・コイン・ゲームは使わず、
// 学習（要点）→ 確認テスト（習熟度）→ 実践課題（講師の添削）→ 自己育成 の流れで構成します。
import { D } from '../data.js';
import { S, Tp, save, reset, tier, TIERS, TIER_ORDER, COURSE, GRADES, gradeIdx, setGrade, units, unitById, testOf, unitPassed,
  passed, currentKyu, medalOf, totalPassed, yearsIn, forTier, kidName } from '../store.js';
import { guard, toast, modal, celebrate } from '../fx.js';
import { checkProgress } from '../store.js';
import { esc, fmt, fmtFull } from '../util.js';

// 言葉づかい：小4〜中3はです・ます調、高校生以上は講義・ビジネス調
const J = (junior, adult) => (tier() === 'junior' ? junior : adult);
const pct = (v) => `${Math.round((v || 0) * 100)}%`;
const PASS = () => D.study?.passRate ?? 0.8;
const md = (t = tier()) => medalOf(t);
const mName = (t = tier()) => Tp(md(t).name);
const val = (el, sel) => (el.querySelector(sel)?.value || '').trim();
const bar = (v, color = 'var(--orange)') => `<div class="sbar"><i style="width:${Math.min(100, Math.round(v * 100))}%;background:${color}"></i></div>`;
const medal = (t, size = 36) => `<span aria-hidden="true" class="smedal" style="width:${size}px;height:${size}px;font-size:${size / 2.6}px;background:radial-gradient(circle at 35% 30%,#fff 0 12%,${md(t).color} 60%);border-color:${md(t).color}">★</span>`;
const card = (inner, cls = '') => `<section class="kcard ${cls}">${inner}</section>`;
const h = (title, lead = '') => `<header class="shead"><h1>${title}</h1>${lead ? `<p>${lead}</p>` : ''}</header>`;

// 単元の状態
function unitState(u) {
  const t = testOf(u.id); const tasks = myTasks(u.id);
  const fbNew = tasks.some((k) => k.fb?.some((f) => !f.read));
  if (unitPassed(u.id)) return { key: 'pass', label: `合格 ${pct(t.best)}`, cls: 'mint', fbNew, tasks };
  if (t) return { key: 'try', label: `確認テスト ${pct(t.best)}（再挑戦できます）`, cls: 'egg', fbNew, tasks };
  return { key: 'new', label: '未学習', cls: 'cream', fbNew, tasks };
}
// 学習コースで作った記録だけを出す（年長〜小3のころの記録は島コース側に残す）
const sr = (arr) => arr.filter((x) => x.kid === 'me' && x.tier && x.tier !== 'kids');
const myTasks = (unitId) => S.study.tasks.filter((k) => k.kid === 'me' && (!unitId || k.unit === unitId)).sort((a, b) => b.t - a.t);
const nextUnit = () => units().find((u) => !unitPassed(u.id)) || null;
const mastery = () => { const us = units(); const n = us.filter((u) => unitPassed(u.id)).length; return { n, total: us.length, rate: us.length ? n / us.length : 0 }; };
const TASK_STATUS = { submitted: ['提出済み・講師の確認待ち', 'sky'], checked: ['講師が確認しました', 'mint'], returned: ['講師から再提出の依頼', 'peach'] };

// 決まった順番で選択肢を並べ替える（毎回同じ並び・正解の位置が偏らない）
function order(q) {
  const idx = q.choices.map((_, i) => i); let s = [...q.q].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  for (let i = idx.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

// ---------------- ホーム（学習ダッシュボード） ----------------
function home(el) {
  const nu = nextUnit(); const m = mastery(); const cur = currentKyu();
  const fb = myTasks().flatMap((k) => (k.fb || []).map((f) => ({ ...f, k }))).sort((a, b) => b.t - a.t)[0];
  const msg = sr(S.messages).filter((x) => x.from === 'teacher').sort((a, b) => b.t - a.t)[0];
  const lastRefl = sr(S.reflections).sort((a, b) => b.t - a.t)[0];
  const week = Date.now() - 7 * 864e5;
  const todo = [
    [nu ? `「${esc(nu.title)}」の確認テストで${pct(PASS())}以上を取る` : 'すべての単元に合格しました', !nu, nu ? `#/learn/${nu.id}` : '#/record'],
    [J('実践課題を1つ提出する', '実践課題を1件提出する'), myTasks().some((k) => k.t > week), nu ? `#/learn/${nu.id}#task` : '#/learn'],
    [J('授業のあとに振り返りレポートを書く', '授業後レポートを提出する'), sr(S.reflections).some((r) => r.t > week), '#/grow'],
  ];
  const hour = new Date().getHours();
  const hello = tier() === 'pro' ? 'お疲れさまです' : hour < 11 ? 'おはようございます' : hour < 18 ? 'こんにちは' : 'こんばんは';
  el.innerHTML = `${h(`${esc(S.profile.nickname)}さん、${hello}`, `${COURSE[tier()]}（${TIERS[tier()]}）・在籍${yearsIn()}年目`)}
  ${nu ? card(`<p class="eyebrow">${J('次に学ぶ単元', '次の単元')}</p><h2>${nu.kyu}級　${esc(nu.title)}</h2><p>${esc(nu.goal)}</p>
    <a class="kbtn wide" href="#/learn/${nu.id}">${J('学習を始める', '学習を続ける')}</a>`, 'egg') : card(`<h2>全12単元に合格しました</h2><p>${J('グランプリに向けて、事業アイデアを講師と一緒に仕上げましょう。', 'グランプリ（事業提案）の提出に向けて、講師と最終調整を行いましょう。')}</p>`, 'mint')}
  <div class="sgrid">
    ${card(`<p class="eyebrow">習熟度</p><div class="big">${m.n}<small> / ${m.total} 単元</small></div>${bar(m.rate, md().color)}<p class="muted" style="margin:6px 0 0">${medal(tier(), 22)} ${mName()}${cur ? ` ${cur}級` : '・未取得'}</p>`)}
    ${card(`<p class="eyebrow">${J('今週やること', '今週のタスク')}</p><ul class="todo">${todo.map(([t, ok, href]) => `<li class="${ok ? 'ok' : ''}"><a href="${href}"><span aria-hidden="true">${ok ? '✓' : '○'}</span>${t}</a></li>`).join('')}</ul>`)}
  </div>
  ${card(`<div class="row between"><h2 style="margin:0">講師から</h2><a class="kbtn small sub" href="#/coach">${J('やりとりを見る', 'すべて見る')}</a></div>
    ${fb ? `<div class="fb"><small>${esc(unitById(fb.k.unit)?.title || '')}の実践課題へのコメント・${fmt(fb.t)}</small><p>${esc(fb.text)}</p></div>` : ''}
    ${msg ? `<div class="fb"><small>メッセージ・${fmt(msg.t)}</small><p>${esc(msg.text)}</p></div>` : ''}
    ${!fb && !msg ? `<p class="muted">${J('実践課題を出すと、講師からコメントが届きます。', '実践課題を提出すると、講師の添削が届きます。')}</p>` : ''}`, 'sky')}
  ${card(`<div class="row between"><h2 style="margin:0">自己育成ノート</h2><a class="kbtn small sub" href="#/grow">${J('ノートを開く', '開く')}</a></div>
    <p class="muted" style="margin:6px 0 0">${lastRefl ? `最新の振り返り（${fmt(lastRefl.t)}）：${esc(lastRefl.next || lastRefl.learned || '')}` : J('授業の振り返り・目標・アイデアをここに記録します。', '授業後レポート・目標・事業アイデアを記録し、講師のフィードバックを受けられます。')}</p>`)}`;
}

// ---------------- 学習（単元一覧・単元ページ） ----------------
function learn(el, sub) {
  if (sub) return unitPage(el, sub);
  const m = mastery();
  el.innerHTML = `${h('学習', J('12の単元を順番に学びます。各単元は「要点 → 確認テスト → 実践課題」の流れです。確認テストで80%以上を取ると、その級に合格します。', '全12単元。要点の確認、確認テスト（80%以上で合格・級を認定）、実践課題（講師が添削）の3段階で進めます。'))}
  ${card(`<div class="row between"><b>習熟度 ${m.n} / ${m.total}</b><span>${pct(m.rate)}</span></div>${bar(m.rate, md().color)}`)}
  <ol class="ulist">${units().map((u) => { const st = unitState(u); return `<li><a class="kcard ${st.cls}" href="#/learn/${u.id}">
    <span class="kyu">${u.kyu}級</span><span class="tx"><b>${esc(u.title)}</b><small>${st.label}${st.tasks.length ? '・課題提出済み' : ''}${st.fbNew ? '・<em>講師から新しいコメント</em>' : ''}</small></span><span aria-hidden="true">›</span></a></li>`; }).join('')}</ol>
  ${card(`<h2>ケース教材</h2><p class="muted">${J('起業家の話や、失敗から学んだ例を読めます。', '経営者の事例、失敗事例、意思決定ケースを読み、単元の学びを実際の場面に当てはめます。')}</p><a class="kbtn sub" href="#/cases">ケース教材を開く</a>`)}`;
}

function unitPage(el, id) {
  id = id.split('#')[0];
  const us = units(); const i = us.findIndex((u) => u.id === id); const u = us[i];
  if (!u) { location.hash = '#/learn'; return; }
  const t = testOf(u.id); const tasks = myTasks(u.id);
  tasks.forEach((k) => k.fb?.forEach((f) => { if (!f.read) { f.read = true; S.unreadComments = Math.max(0, (S.unreadComments || 0) - 1); } })); save();
  el.innerHTML = `<a class="back" href="#/learn">← 単元一覧</a>
  ${h(`${u.kyu}級　${esc(u.title)}`, `学習目標：${esc(u.goal)}`)}
  ${card(`<h2>1. 要点</h2><ol class="points">${u.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>`)}
  ${card(`<h2>2. 確認テスト</h2><p class="muted">全${u.quiz.length}問・${pct(PASS())}以上で合格${t ? `・これまでの最高 ${pct(t.best)}（${t.tries}回）` : ''}</p>
    <form class="quiz">${u.quiz.map((q, n) => `<fieldset><legend>Q${n + 1}. ${esc(q.q)}</legend>${order(q).map((c) => `<label class="opt"><input type="radio" name="q${n}" value="${c}"> ${esc(q.choices[c])}</label>`).join('')}<div class="why" hidden></div></fieldset>`).join('')}
    <button class="kbtn wide" type="submit">採点する</button></form><div class="qres" aria-live="polite"></div>`, 'sky')}
  ${card(`<h2 id="task">3. 実践課題</h2><p>${esc(u.task.prompt)}</p><ul class="hints">${u.task.hints.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <label class="field"><span>${J('あなたの答え', '回答')}</span><textarea class="kin" rows="6" maxlength="1200" placeholder="${J('ここに書いてください（本名や学校名、連絡先は書かないでください）', '本名・所属・連絡先などの個人情報は記載しないでください')}"></textarea></label>
    <button class="kbtn wide send">${J('講師に提出する', '講師に提出')}</button>
    ${tasks.map(taskHtml).join('')}`)}
  <div class="row between">${i > 0 ? `<a class="kbtn sub small" href="#/learn/${us[i - 1].id}">← 前の単元</a>` : '<span></span>'}${i < us.length - 1 ? `<a class="kbtn sub small" href="#/learn/${us[i + 1].id}">次の単元 →</a>` : ''}</div>`;
  if (location.hash.endsWith('#task')) el.querySelector('#task').scrollIntoView();
  el.querySelector('.quiz').onsubmit = async (e) => {
    e.preventDefault(); const f = e.currentTarget;
    const ans = u.quiz.map((_, n) => f.querySelector(`[name=q${n}]:checked`)?.value);
    if (ans.some((a) => a == null)) { el.querySelector('.qres').innerHTML = `<p class="warnline">${J('すべての問題に答えてから採点してください。', '未回答の問題があります。')}</p>`; return; }
    let ok = 0;
    u.quiz.forEach((q, n) => { const right = +ans[n] === q.answer; if (right) ok++; const w = f.querySelectorAll('.why')[n]; w.hidden = false;
      w.className = `why ${right ? 'good' : 'bad'}`; w.innerHTML = `<b>${right ? '正解' : `不正解（正解：${esc(q.choices[q.answer])}）`}</b> ${esc(q.why)}`; });
    const score = ok / u.quiz.length; const was = unitPassed(u.id);
    const rec = S.study.tests[u.id] ||= { best: 0, tries: 0, hist: [] };
    rec.tries++; rec.last = score; rec.best = Math.max(rec.best, score); rec.t = Date.now(); rec.hist.push({ t: Date.now(), s: score }); save();
    el.querySelector('.qres').innerHTML = `<div class="kcard ${score >= PASS() ? 'mint' : 'peach'}" style="box-shadow:none"><b>${ok} / ${u.quiz.length} 問正解（${pct(score)}）</b><p style="margin:4px 0 0">${score >= PASS()
      ? (was ? '合格済みの単元です。復習できました。' : `合格です。${mName()} ${u.kyu}級に認定されました。続けて実践課題に取り組みましょう。`)
      : J('解説を読んで、もう一度挑戦しましょう。何度でも受けられます。', '解説を確認し、再受験してください。何度でも受験できます。')}</p></div>`;
    const got = checkProgress(); if (got.length) await celebrate(got, D);
    document.dispatchEvent(new CustomEvent('kids:update'));
  };
  el.querySelector('.send').onclick = async () => {
    const v = val(el, 'textarea'); if (v.length < 10) { toast(J('もう少しくわしく書いてみましょう（10文字以上）', '10文字以上で記入してください')); return; }
    if (!(await guard(v, '実践課題'))) return;
    S.study.tasks.push({ id: 'tk' + Date.now(), kid: 'me', tier: tier(), unit: u.id, text: v, t: Date.now(), status: 'submitted', fb: [] }); save();
    toast('提出しました。講師の添削をお待ちください。'); unitPage(el, id);
  };
}
const taskHtml = (k) => `<div class="task"><div class="row between"><small>${fmtFull(k.t)} 提出</small><span class="tag ${TASK_STATUS[k.status]?.[1] || ''}">${TASK_STATUS[k.status]?.[0] || ''}</span></div>
  <p class="ans">${esc(k.text)}</p>${(k.fb || []).map((f) => `<div class="fb"><small>講師・${fmt(f.t)}</small><p>${esc(f.text)}</p></div>`).join('')}${k.sample ? '<small class="muted">（プレビュー用の見本です）</small>' : ''}</div>`;

// ---------------- 講師とのやりとり ----------------
function coach(el) {
  const tasks = myTasks(); const ms = sr(S.messages).sort((a, b) => a.t - b.t);
  ms.forEach((m) => { if (m.from === 'teacher') m.read = true; }); S.unreadComments = 0; save();
  el.innerHTML = `${h('講師とのやりとり', J(`担当：${esc(S.teacher)}。課題へのコメントや、わからないことの質問ができます。やりとりは講師とあなただけが見られます。`, `担当講師：${esc(S.teacher)}。実践課題の添削と質問への回答はここに届きます（講師と本人のみ閲覧可）。`))}
  ${card(`<h2>${J('質問する', '講師に質問する')}</h2><label class="field"><span>${J('どの単元について？', '関連する単元')}</span><select class="kin unit"><option value="">指定なし</option>${units().map((u) => `<option value="${u.id}">${u.kyu}級 ${esc(u.title)}</option>`).join('')}</select></label>
    <label class="field"><span>${J('質問の内容', '質問内容')}</span><textarea class="kin q" rows="3" maxlength="400"></textarea></label><button class="kbtn ask">送信</button>
    <ul class="thread">${ms.slice(-8).map((m) => `<li class="${m.from}"><small>${m.from === 'teacher' ? '講師' : 'あなた'}・${fmt(m.t)}</small><p>${esc(m.text)}</p></li>`).join('')}</ul>`, 'sky')}
  ${card(`<h2>実践課題の添削</h2>${tasks.length ? tasks.map((k) => `<div class="task"><b>${esc(unitById(k.unit)?.kyu || '')}級 ${esc(unitById(k.unit)?.title || '')}</b>${taskHtml(k).replace('<div class="task">', '<div>')}<a class="kbtn small sub" href="#/learn/${k.unit}#task">この単元を開く</a></div>`).join('') : `<p class="muted">${J('まだ提出した課題はありません。単元の最後にある実践課題から提出できます。', '提出済みの課題はありません。')}</p>`}`)}`;
  el.querySelector('.ask').onclick = async () => {
    const q = val(el, '.q'); if (!q) return; if (!(await guard(q, '講師への質問'))) return;
    const un = unitById(el.querySelector('.unit').value);
    S.messages.push({ id: 'ms' + Date.now(), kid: 'me', tier: tier(), from: 'kid', t: Date.now(), text: un ? `【${un.kyu}級 ${un.title}】${q}` : q, read: true }); save();
    toast('送信しました。'); coach(el);
  };
}

// ---------------- 自己育成ノート ----------------
function grow(el) {
  const Q = D.content.reflectQ?.[tier()] || D.content.reflectQ.junior;
  const refl = sr(S.reflections).sort((a, b) => b.t - a.t).slice(0, 5);
  const ideas = sr(S.ideas).sort((a, b) => b.t - a.t);
  const F = S.future;
  el.innerHTML = `${h('自己育成ノート', J('授業の振り返り、目標、アイデアを書きためて、講師からアドバイスをもらいましょう。', '学びを行動に変えるための記録です。授業後レポート・目標・事業アイデアは講師がフィードバックします。'))}
  ${card(`<h2>${J('授業の振り返り', '授業後レポート')}</h2>${Q.map((q, n) => `<label class="field"><span>${n + 1}. ${esc(Tp(q.l))}</span><textarea class="kin" rows="2" data-k="${q.k}" maxlength="300"></textarea></label>`).join('')}
    <button class="kbtn sendR">提出</button>
    <ul class="klist">${refl.map((r) => `<li><div class="tx"><small>${fmt(r.t)}</small>${Q.map((q) => r[q.k] ? `<span><b>${esc(Tp(q.l)).replace(/（.*）/, '')}：</b>${esc(r[q.k])}</span>` : '').join('')}${(r.comments || []).map((c) => `<div class="fb"><small>講師</small><p>${esc(c.text)}</p></div>`).join('')}</div></li>`).join('')}</ul>`, 'sky')}
  ${card(`<h2>${J('目標', '目標設定')}</h2>${[['y10', J('10年後になりたい姿', '10年後のありたい姿')], ['y3', J('3年後の目標', '3年後の目標（数値を含めて）')], ['now', J('今年やること', '今年の重点行動（期限つき）')]].map(([k, l]) => `<label class="field"><span>${l}</span><textarea class="kin goal" rows="2" data-g="${k}" maxlength="200">${esc(F[k]?.text || '')}</textarea></label>`).join('')}
    <button class="kbtn sub saveG">保存</button>`)}
  ${card(`<h2>${J('アイデアノート', '事業アイデア')}</h2>
    <label class="field"><span>${J('アイデアの名前', 'タイトル')}</span><input class="kin" data-i="title" maxlength="40"></label>
    <label class="field"><span>${J('だれの、どんな困りごと？', '顧客と課題')}</span><textarea class="kin" rows="2" data-i="who" maxlength="200"></textarea></label>
    <label class="field"><span>${J('どうやって解決する？', '解決策と提供価値')}</span><textarea class="kin" rows="2" data-i="how" maxlength="200"></textarea></label>
    <label class="field"><span>${J('いくらで、どうやってお金をもらう？', '価格と収益モデル')}</span><input class="kin" data-i="price" maxlength="80"></label>
    <button class="kbtn sendI">${J('ノートに追加（講師にも届きます）', '登録して講師に共有')}</button>
    <ul class="klist">${ideas.map((i) => `<li><div class="tx"><b>${esc(i.title)}</b><small>${fmt(i.t)}・${esc([i.who, i.how, i.price].filter(Boolean).join(' ／ '))}</small>${(i.comments || []).map((c) => `<div class="fb"><small>講師</small><p>${esc(c.text)}</p></div>`).join('')}</div></li>`).join('')}</ul>`)}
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
  el.querySelector('.sendI').onclick = async () => {
    const d = Object.fromEntries([...el.querySelectorAll('[data-i]')].map((x) => [x.dataset.i, x.value.trim()]));
    if (!d.title) { toast('タイトルを入力してください'); return; } if (!(await guard(Object.values(d), '事業アイデア'))) return;
    S.ideas.push({ id: 'id' + Date.now(), kid: 'me', tier: tier(), t: Date.now(), ...d, to: '', notes: [], comments: [] }); save(); toast('登録しました。'); grow(el);
  };
  el.querySelector('.sendF').onclick = async () => {
    const story = val(el, '[data-f=story]'), learnTxt = val(el, '[data-f=learn]'); if (!story) return;
    if (!(await guard([story, learnTxt], '失敗の記録'))) return;
    S.failuresMine.unshift({ story, learn: learnTxt, tier: tier(), t: Date.now() }); save(); grow(el);
  };
}

// ---------------- 修了記録（習熟度・級・メダル） ----------------
function record(el) {
  const m = mastery();
  const shelf = TIER_ORDER.map((t) => ({ t, n: Object.keys(S.kenteiPassed[t] || {}).length, c: currentKyu(t) }));
  el.innerHTML = `${h('修了記録', J('合格した級は、学年が上がっても消えずに積み上がります。', '合格した級・習熟度は進級後も引き継がれ、メダルの色で積み上がります。'))}
  ${card(`<h2>メダルの積み上げ</h2><p class="muted" style="margin-top:0">在籍${yearsIn()}年目・合格した級の合計 ${totalPassed()}</p>
    <div class="sgrid4">${shelf.map(({ t, n, c }) => `<div class="medalbox ${t === tier() ? 'cur' : ''}" style="background:${md(t).bg};--mc:${md(t).color}">${medal(t, 40)}<b>${mName(t)}</b><small>${esc(TIERS[t])}</small><small>${n ? `最高 ${c}級（${n}/12）` : (t === tier() ? '挑戦中' : '—')}</small></div>`).join('')}</div>`)}
  ${card(`<h2>単元ごとの習熟度</h2><p class="muted" style="margin-top:0">${m.n} / ${m.total} 単元合格</p>
    <div class="table-wrap"><table class="stable"><thead><tr><th>級</th><th>単元</th><th>最高点</th><th>受験</th><th>課題</th></tr></thead><tbody>
    ${units().map((u) => { const t = testOf(u.id); const k = myTasks(u.id); return `<tr><td>${u.kyu}級</td><td><a href="#/learn/${u.id}">${esc(u.title)}</a></td><td>${t ? `${unitPassed(u.id) ? '✓ ' : ''}${pct(t.best)}` : '—'}</td><td>${t ? `${t.tries}回` : '—'}</td><td>${k.length ? `${k.length}件` : '—'}</td></tr>`; }).join('')}</tbody></table></div>`)}
  ${card(`<h2>合格証</h2>${totalPassed() ? [...TIER_ORDER].reverse().flatMap((t) => Object.keys(S.kenteiPassed[t] || {}).map(Number).sort((a, b) => a - b).map((k) => `<div class="certs" style="border-color:${md(t).color};background:${md(t).bg}"><small>CEOキッズ検定・${esc(TIERS[t])}</small><b style="color:${md(t).color}">${mName(t)} ${k}級 合格</b><small>${esc(S.profile.nickname)}・${new Date(S.kenteiPassed[t][k]).toLocaleDateString('ja-JP')}・サンプル</small></div>`)).join('') : '<p class="muted">確認テストに合格すると表示されます。</p>'}`)}
  <p class="muted center">本番の検定は教室で実施します。ここでの判定はプレビュー用のサンプルです。</p>`;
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
  const path = [];
  const draw = (id) => {
    const n = c.nodes[id]; path.push(id);
    el.innerHTML = `<a class="back" href="#/cases">← ケース教材</a>${h(esc(Tp(c.title)), esc(Tp(c.lead)))}
    ${card(`<p>${esc(n.text)}</p>${n.end ? `<p class="muted">${J('ほかの選択肢を選ぶと、どうなったでしょう？', '別の選択をした場合の結果も確認してみましょう。')}</p><button class="kbtn sub again">最初から考え直す</button>`
      : n.choices.map((ch, i) => `<button class="kbtn wide ${i ? 'sub' : ''} ch" data-to="${ch.to}" style="margin:0 0 8px">${esc(ch.label)}</button>`).join('')}`, n.end ? 'mint' : 'sky')}`;
    el.querySelectorAll('.ch').forEach((b) => b.onclick = () => draw(b.dataset.to));
    el.querySelector('.again')?.addEventListener('click', () => draw(c.start));
  };
  draw(c.start);
}

// ---------------- アカウント（設定） ----------------
function account(el) {
  const gi = gradeIdx();
  el.innerHTML = `${h('アカウント', '')}
  ${card(`<label class="field"><span>表示名（ニックネーム）</span><input class="kin nick" maxlength="12" value="${esc(S.profile.nickname)}"><small>本名は使わないでください。</small></label>
    <label class="field"><span>学年</span><select class="kin grade">${GRADES.map((g, i) => `<option value="${i}" ${i === gi ? 'selected' : ''}>${g}</option>`).join('')}</select><small>学年に合わせてコースが自動で決まり、毎年4月に進級します（現在：${COURSE[tier()]}）。</small></label>
    <label class="field"><span>教室</span><input class="kin" value="${esc(S.classroom)}" disabled></label>
    <button class="kbtn save">保存</button>`)}
  ${card(`<p class="muted">プレビューのデータは、この端末のブラウザの中だけに保存されています。</p><button class="kbtn sub small reset">サンプルの最初の状態に戻す</button>`, 'cream')}`;
  el.querySelector('.save').onclick = async () => {
    const nick = val(el, '.nick'); if (!nick) return; if (!(await guard(nick, 'ニックネーム'))) return;
    S.profile.nickname = nick; save(); toast('保存しました。'); document.dispatchEvent(new CustomEvent('kids:update'));
  };
  el.querySelector('.grade').onchange = (e) => { setGrade(+e.target.value); document.dispatchEvent(new CustomEvent('kids:settings')); };
  el.querySelector('.reset').onclick = () => { reset(); document.dispatchEvent(new CustomEvent('kids:settings')); location.hash = '#/home'; };
}

export const STUDY_ROUTES = { home: { render: home }, learn: { render: learn }, coach: { render: coach }, grow: { render: grow }, record: { render: record }, cases: { render: cases }, account: { render: account } };
export const STUDY_TABS = [['home', 'map', 'ホーム'], ['learn', 'book', '学習'], ['coach', 'letter', '講師'], ['grow', 'sprout', '自己育成'], ['record', 'star', '記録']];
export const studyTitle = { home: 'ホーム', learn: '学習', coach: '講師とのやりとり', grow: '自己育成ノート', record: '修了記録', cases: 'ケース教材', account: 'アカウント' };
export { kidName };
