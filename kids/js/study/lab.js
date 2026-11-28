// ラボ：マネーラボ（仮想資産管理）・ビジネスラボ（商品企画）・発表スタジオ（発表提出と講師評価）
// 仮想のお金だけを使います。実際の投資や取引、成績のランキングは行いません（仕様書5章の安全設計）。
import { D } from '../data.js';
import { S, save, tier } from '../store.js';
import { guard, toast } from '../fx.js';
import { esc, fmt } from '../util.js';
import { J, val, card, h, sr, myTasks, TASK_STATUS } from './common.js';

const yen = (n) => `${Math.round(n).toLocaleString('ja-JP')}円`;
const man = (n) => `${(Math.round(n / 1000) / 10).toLocaleString('ja-JP')}万円`;

export function lab(el) {
  el.innerHTML = `${h('ラボ', J('学んだことを、仮想のお金や商品企画で試してみる場所です。', '学びを試す実験の場である。仮想資産・企画書・発表で、意思決定を練習する。'))}
  <div class="labs">
    <a class="kcard peach" href="#/compound"><b>複利ラボ</b><small>${J('お金も会社も「増えた分がまた増える」複利で大きくなります。計算して確かめます。', '投資の複利と事業の複利（利益の再投資）を計算し、計算ドリルで身につける。')}</small></a>
    <a class="kcard sky" href="#/money"><b>マネーラボ</b><small>${J('積み立てや分散を、仮想のお金で体験します。', '積立・インフレ・分散投資を仮想資産でシミュレーションする。')}</small></a>
    <a class="kcard egg" href="#/biz"><b>ビジネスラボ</b><small>${J('商品のアイデアを企画書にして、利益を計算します。', '商品・事業の企画書を作り、損益と損益分岐点を計算する。')}</small></a>
    <a class="kcard mint" href="#/present"><b>発表スタジオ</b><small>${J('発表原稿を講師に提出して、評価とアドバイスをもらいます。', '発表・提案の原稿を提出し、講師の評価を受ける。')}</small></a>
    <div class="kcard cream"><b>チームプロジェクト</b><small>${J('仲間との共同の課題は、教室で講師と一緒に行います。', '協働課題は、講師の管理のもと教室で実施する（サイト上で生徒同士が直接やり取りすることはない）。')}</small></div>
  </div>`;
}

// ---------------- マネーラボ ----------------
// 分散体験用の「架空の10年間」の年率（%）。学習用に作った数字で、実在の商品・指数の実績ではありません。
const ASSETS = [
  { id: 'dep', name: '預金', color: '#7a8397', r: [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2] },
  { id: 'bond', name: '債券', color: '#2f6fb3', r: [2, 1, 3, -1, 2, 1, 2, 0, 3, 1] },
  { id: 'stock', name: '株式（1社）', color: '#d9534f', r: [18, -12, 25, 8, -30, 15, 10, -5, 22, 6] },
  { id: 'fund', name: '投資信託（分散）', color: '#12a795', r: [9, -3, 12, 4, -10, 8, 6, -1, 11, 4] },
];
export function money(el) {
  const st = S.study.money ||= { alloc: { dep: 25, bond: 25, stock: 25, fund: 25 }, tsumi: { m: tier() === 'junior' ? 3000 : 30000, y: 20, r: 3, inf: 2 }, log: [] };
  el.innerHTML = `<a class="back" href="#/lab">← ラボ</a>${h('マネーラボ', J('仮想のお金で、お金の増え方と減り方を体験します。本物のお金は使いません。', '仮想資産で、複利・インフレ・リスクと分散を体験する。実際の投資・売買は行わない。'))}
  ${card(`<h2>1. 積み立てシミュレーター</h2><p class="muted" style="margin-top:0">${J('毎月同じ金額を積み立てると、複利でどう増えるかを見てみましょう。', '毎月一定額を積み立てた場合の元本・評価額と、インフレを考慮した実質価値を比較する。')}</p>
    <div class="formgrid">
      <label class="field"><span>毎月の金額（円）</span><input class="kin" type="number" min="0" step="1000" data-t="m" value="${st.tsumi.m}"></label>
      <label class="field"><span>年数</span><input class="kin" type="number" min="1" max="50" data-t="y" value="${st.tsumi.y}"></label>
      <label class="field"><span>想定の利回り（年%）</span><input class="kin" type="number" min="0" max="10" step="0.5" data-t="r" value="${st.tsumi.r}"></label>
      <label class="field"><span>物価上昇率（年%）</span><input class="kin" type="number" min="0" max="10" step="0.5" data-t="inf" value="${st.tsumi.inf}"></label>
    </div><div class="tres"></div>
    <p class="muted">${J('利回りは仮の数字です。実際の投資では、元本が減ることもあります。', '利回りは一定と仮定した計算である。実際には変動し、元本割れもあり得る。')}</p>`, 'sky')}
  ${card(`<h2>2. 仮想100万円の分散体験</h2><p class="muted" style="margin-top:0">${J('100万円を4つに分けて、架空の10年間でどうなるかを見てみましょう。', '100万円を4資産に配分し、架空の10年間の値動きで結果を比較する。')}</p>
    ${ASSETS.map((a) => `<label class="field alloc"><span><i style="background:${a.color}"></i>${esc(a.name)} <b data-p="${a.id}">${st.alloc[a.id]}%</b></span><input type="range" min="0" max="100" step="5" data-a="${a.id}" value="${st.alloc[a.id]}"></label>`).join('')}
    <p class="sum"></p><div class="ares"></div>
    <p class="muted">値動きは学習用に作った架空の数字で、実在の商品や将来の成績を示すものではありません。</p>
    <label class="field"><span>${J('気づいたこと', '考察（リスクと分散について）')}</span><textarea class="kin note" rows="2" maxlength="300"></textarea></label><button class="kbtn sub small saveN">記録する</button>
    <ul class="klist">${(st.log || []).slice(0, 5).map((l) => `<li><div class="tx"><small>${fmt(l.t)}・${esc(l.alloc)}</small><span>${esc(l.text)}</span></div></li>`).join('')}</ul>`)}`;
  const tsumi = () => {
    const g = (k) => +el.querySelector(`[data-t=${k}]`).value || 0; const m = g('m'), y = Math.min(50, g('y')), r = g('r') / 100 / 12, inf = g('inf') / 100;
    st.tsumi = { m, y, r: g('r'), inf: g('inf') };
    let v = 0; const pts = [0]; for (let i = 1; i <= y * 12; i++) { v = v * (1 + r) + m; if (i % 12 === 0) pts.push(v); }
    const p = m * 12 * y; const real = v / Math.pow(1 + inf, y);
    el.querySelector('.tres').innerHTML = `<div class="figs"><div><small>積み立てた元本</small><b>${man(p)}</b></div><div><small>${y}年後の評価額</small><b>${man(v)}</b></div><div><small>増えた分</small><b>${man(v - p)}</b></div><div><small>物価上昇を考えた実質</small><b>${man(real)}</b></div></div>
      ${spark([pts, pts.map((_, i) => m * 12 * i)], ['#12a795', '#9aa3b5'])}<p class="muted" style="margin:4px 0 0"><i class="lg" style="background:#12a795"></i>評価額 <i class="lg" style="background:#9aa3b5"></i>元本</p>`;
    save();
  };
  const alloc = () => {
    ASSETS.forEach((a) => { st.alloc[a.id] = +el.querySelector(`[data-a=${a.id}]`).value; el.querySelector(`[data-p=${a.id}]`).textContent = `${st.alloc[a.id]}%`; });
    const tot = Object.values(st.alloc).reduce((x, y) => x + y, 0);
    el.querySelector('.sum').innerHTML = tot === 100 ? '合計 100%' : `<span class="warnline">合計が${tot}%です。100%にしてください。</span>`;
    if (tot !== 100) { el.querySelector('.ares').innerHTML = ''; return; }
    const path = [1000000]; let worst = 0; const vals = Object.fromEntries(ASSETS.map((a) => [a.id, 1000000 * st.alloc[a.id] / 100]));
    for (let y = 0; y < 10; y++) { const before = path[path.length - 1]; ASSETS.forEach((a) => { vals[a.id] *= 1 + a.r[y] / 100; }); const now = Object.values(vals).reduce((x, z) => x + z, 0); worst = Math.min(worst, now / before - 1); path.push(now); }
    const lo = Math.min(...path); const end = path[10];
    const single = ASSETS.map((a) => { let v = 1000000, w = 0; a.r.forEach((x) => { w = Math.min(w, x / 100); v *= 1 + x / 100; }); return { a, v, w }; });
    el.querySelector('.ares').innerHTML = `<div class="figs"><div><small>10年後</small><b>${man(end)}</b></div><div><small>途中で一番少ないとき</small><b>${man(lo)}</b></div><div><small>一番悪い年</small><b>${Math.round(worst * 1000) / 10}%</b></div></div>
      ${spark([path], ['#f28520'])}
      <details class="case"><summary>${J('1つだけに全部入れたら？', '単一資産に全額を投じた場合との比較')}</summary><table class="stable"><thead><tr><th>資産</th><th>10年後</th><th>一番悪い年</th></tr></thead><tbody>${single.map(({ a, v, w }) => `<tr><td>${esc(a.name)}</td><td>${man(v)}</td><td>${Math.round(w * 100)}%</td></tr>`).join('')}</tbody></table>
      <p class="muted">${J('大きく増える可能性があるものは、大きく減る年もあります。分けておくと、減り方をおさえられます。', '期待リターンの高い資産ほど下落幅も大きい。分散には、最悪の年の下落を抑える効果がある。')}</p></details>`;
    save();
  };
  el.querySelectorAll('[data-t]').forEach((i) => i.oninput = tsumi);
  el.querySelectorAll('[data-a]').forEach((i) => i.oninput = alloc);
  tsumi(); alloc();
  el.querySelector('.saveN').onclick = async () => {
    const v = val(el, '.note'); if (!v) return; if (!(await guard(v, 'マネーラボ'))) return;
    (st.log ||= []).unshift({ t: Date.now(), text: v, alloc: ASSETS.map((a) => `${a.name}${st.alloc[a.id]}%`).join(' ') }); save(); toast('記録しました。'); money(el);
  };
}
// 小さな折れ線グラフ（SVG）
function spark(series, colors) {
  const W = 320, H = 110, all = series.flat(); const mx = Math.max(...all, 1); const mn = Math.min(0, ...all);
  const line = (s) => s.map((v, i) => `${(i / (s.length - 1 || 1)) * (W - 8) + 4},${H - 6 - ((v - mn) / (mx - mn || 1)) * (H - 14)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="推移のグラフ"><line x1="4" x2="${W - 4}" y1="${H - 6}" y2="${H - 6}" stroke="#e1e5ec"/>${series.map((s, i) => `<polyline fill="none" stroke="${colors[i]}" stroke-width="2.5" points="${line(s)}"/>`).join('')}</svg>`;
}

// ---------------- 複利ラボ ----------------
// ①お金の複利（単利との比較・72の法則） ②事業の複利（利益の再投資で資本が増える） ③計算ドリル
const pctf = (x) => `${Math.round(x * 10) / 10}%`;
export function compound(el) {
  const st = S.study.compound ||= { inv: { p: tier() === 'junior' ? 10000 : 1000000, r: 5, y: 20 }, biz: { c: 10000000, roi: 20, re: 70, y: 10 }, drill: { ok: 0, n: 0, seed: 1 } };
  el.innerHTML = `<a class="back" href="#/lab">← ラボ</a>${h('複利ラボ', J('「増えた分がまた増える」のが複利です。お金も会社も、この仕組みで大きくなります。', '複利とは、増えた分が元本に加わり、次はその合計に対して増えていく仕組みである。投資だけでなく、事業も利益を再投資することで複利的に成長する。'))}
  ${card(`<h2>1. お金の複利（投資）</h2><p class="muted" style="margin-top:0">${J('単利（元のお金にだけ利息がつく）と比べてみましょう。', '単利（元本にのみ利息が付く）と複利（利息にも利息が付く）を比較する。')}</p>
    <div class="formgrid">
      <label class="field"><span>元本（円）</span><input class="kin" type="number" min="0" step="10000" data-v="p" value="${st.inv.p}"></label>
      <label class="field"><span>年利（%）</span><input class="kin" type="number" min="0" max="30" step="0.5" data-v="r" value="${st.inv.r}"></label>
      <label class="field"><span>年数</span><input class="kin" type="number" min="1" max="60" data-v="y" value="${st.inv.y}"></label>
    </div><div class="ires"></div>
    <p class="muted">${J('計算の式：元本 ×（1＋年利）を年数の回数だけかける。', '計算式：元本 ×（1＋年利）^年数。72の法則：72 ÷ 年利(%) ≒ 元本が2倍になる年数。')}</p>`, 'sky')}
  ${card(`<h2>2. 事業の複利（利益の再投資）</h2><p class="muted" style="margin-top:0">${J('会社は、もうけを使い切らずに次の商品や店に使うと、もうける力そのものが大きくなります。', '事業は、利益を配当や消費に回さず、設備・人材・新店舗などに再投資すると、稼ぐ力（資本）そのものが増える。成長率 ≒ 資本利益率 × 再投資率。')}</p>
    <div class="formgrid">
      <label class="field"><span>最初の事業資本（円）</span><input class="kin" type="number" min="0" step="1000000" data-b="c" value="${st.biz.c}"></label>
      <label class="field"><span>資本利益率（年%）</span><input class="kin" type="number" min="0" max="100" step="1" data-b="roi" value="${st.biz.roi}"></label>
      <label class="field"><span>再投資率（利益の何%を再投資）</span><input class="kin" type="number" min="0" max="100" step="5" data-b="re" value="${st.biz.re}"></label>
      <label class="field"><span>年数</span><input class="kin" type="number" min="1" max="30" data-b="y" value="${st.biz.y}"></label>
    </div><div class="bres"></div>
    <p class="muted">資本利益率は一定と仮定した学習用の計算である。実際の事業では、規模が大きくなるほど同じ利益率を保つことが難しくなる。</p>`, 'egg')}
  ${card(`<h2>3. 計算ドリル</h2><p class="muted" style="margin-top:0">${J('電卓を使ってかまいません。答えを入れて「答え合わせ」を押します。', '電卓の使用は可。誤差1%以内を正解とする。')}</p>
    <div class="drill"></div><p class="muted">これまでの正解：<b>${st.drill.ok}</b> ／ ${st.drill.n}問</p>`, 'mint')}`;
  const inv = () => {
    const g = (k) => +el.querySelector(`[data-v=${k}]`).value || 0; const p = g('p'), r = g('r') / 100, y = Math.min(60, Math.max(1, g('y')));
    st.inv = { p, r: g('r'), y };
    const cmp = [p], smp = [p]; for (let i = 1; i <= y; i++) { cmp.push(p * Math.pow(1 + r, i)); smp.push(p * (1 + r * i)); }
    const rows = [1, 5, 10, 20, 30, 40].filter((x) => x <= y); if (!rows.includes(y)) rows.push(y);
    el.querySelector('.ires').innerHTML = `<div class="figs"><div><small>${y}年後（複利）</small><b>${man(cmp[y])}</b></div><div><small>${y}年後（単利）</small><b>${man(smp[y])}</b></div><div><small>複利の上乗せ分</small><b>${man(cmp[y] - smp[y])}</b></div><div><small>2倍になるまで（72の法則）</small><b>${r > 0 ? `約${Math.round(72 / (r * 100) * 10) / 10}年` : '―'}</b></div></div>
      ${spark([cmp, smp], ['#d9534f', '#9aa3b5'])}<p class="muted" style="margin:4px 0 0"><i class="lg" style="background:#d9534f"></i>複利 <i class="lg" style="background:#9aa3b5"></i>単利</p>
      <div class="tscroll"><table class="stable"><thead><tr><th>年</th><th>単利</th><th>複利</th><th>差</th></tr></thead><tbody>${rows.map((x) => `<tr><td>${x}年</td><td>${man(smp[x])}</td><td>${man(cmp[x])}</td><td>${man(cmp[x] - smp[x])}</td></tr>`).join('')}</tbody></table></div>`;
    save();
  };
  const bz = () => {
    const g = (k) => +el.querySelector(`[data-b=${k}]`).value || 0; const c0 = g('c'), roi = g('roi') / 100, re = Math.min(100, g('re')) / 100, y = Math.min(30, Math.max(1, g('y')));
    st.biz = { c: c0, roi: g('roi'), re: re * 100, y };
    const run = (rate) => { let c = c0, out = 0; const cap = [c0], prof = []; for (let i = 1; i <= y; i++) { const pr = c * roi; prof.push(pr); c += pr * rate; out += pr * (1 - rate); cap.push(c); } return { c, out, cap, prof }; };
    const A = run(re), Z = run(0), F = run(1);
    el.querySelector('.bres').innerHTML = `<div class="figs"><div><small>${y}年後の事業資本</small><b>${man(A.c)}</b></div><div><small>${y}年目の年間利益</small><b>${man(A.prof[y - 1])}</b></div><div><small>成長率（利益率×再投資率）</small><b>${pctf(roi * re * 100)}</b></div><div><small>再投資せず使った場合の資本</small><b>${man(Z.c)}</b></div></div>
      ${spark([F.cap, A.cap, Z.cap], ['#12a795', '#f28520', '#9aa3b5'])}<p class="muted" style="margin:4px 0 0"><i class="lg" style="background:#12a795"></i>全額再投資 <i class="lg" style="background:#f28520"></i>再投資${Math.round(re * 100)}% <i class="lg" style="background:#9aa3b5"></i>再投資なし</p>
      <div class="tscroll"><table class="stable"><thead><tr><th></th><th>再投資なし</th><th>${Math.round(re * 100)}%</th><th>全額</th></tr></thead><tbody>
        <tr><td>${y}年後の資本</td><td>${man(Z.c)}</td><td>${man(A.c)}</td><td>${man(F.c)}</td></tr>
        <tr><td>${y}年目の利益</td><td>${man(Z.prof[y - 1])}</td><td>${man(A.prof[y - 1])}</td><td>${man(F.prof[y - 1])}</td></tr>
        <tr><td>使った累計</td><td>${man(Z.out)}</td><td>${man(A.out)}</td><td>${man(F.out)}</td></tr></tbody></table></div>
      <p class="muted">${J('もうけを全部使うと、会社は大きくなりません。半分でも次に使うと、毎年のもうけが増えていきます。', '利益を使い切ると資本は増えず、利益も横ばいである。再投資した分だけ翌年の利益が増え、その利益がさらに再投資される。これが事業の複利である。')}</p>`;
    save();
  };
  // ドリル：種を変えると問題が変わる（同じ種なら同じ問題）
  const drill = () => {
    let s = st.drill.seed * 9301 + 49297; const rnd = (a, b) => { s = (s * 1103515245 + 12345) >>> 0; return a + (s % (b - a + 1)); };
    const P = [10, 50, 100, 200, 500][rnd(0, 4)], r = rnd(2, 10), y = rnd(5, 25), roi = rnd(8, 30), re = [40, 50, 60, 70, 80, 100][rnd(0, 5)], r2 = [3, 4, 6, 8, 9, 12][rnd(0, 5)];
    const Q = [
      { q: `${P}万円を年利${r}%の複利で${y}年運用すると、いくらになるか（万円、小数第1位まで）。`, a: P * Math.pow(1 + r / 100, y), u: '万円' },
      { q: `同じ条件を単利で運用した場合との差はいくらか（万円）。`, a: P * Math.pow(1 + r / 100, y) - P * (1 + r / 100 * y), u: '万円' },
      { q: `年利${r2}%で、元本が2倍になるのは約何年後か（72の法則で）。`, a: 72 / r2, u: '年' },
      { q: `資本利益率${roi}%の事業で、利益の${re}%を再投資し続けると、資本の年成長率は何%か。`, a: roi * re / 100, u: '%' },
    ];
    const box = el.querySelector('.drill');
    box.innerHTML = Q.map((x, i) => `<label class="field"><span>Q${i + 1}. ${esc(x.q)}</span><div class="row"><input class="kin" type="number" step="any" data-q="${i}" style="max-width:160px"> <span>${x.u}</span> <b class="dres" data-r="${i}"></b></div></label>`).join('') +
      `<div class="row"><button class="kbtn small check">答え合わせ</button> <button class="kbtn sub small nextD">別の問題</button></div>`;
    box.querySelector('.check').onclick = () => {
      let ok = 0; Q.forEach((x, i) => { const v = parseFloat(box.querySelector(`[data-q="${i}"]`).value); const good = Number.isFinite(v) && Math.abs(v - x.a) <= Math.max(0.05, Math.abs(x.a) * 0.01); if (good) ok++;
        box.querySelector(`[data-r="${i}"]`).innerHTML = good ? '<span class="ok-mark">正解</span>' : `<span class="ng-mark">正解は ${Math.round(x.a * 10) / 10}${x.u}</span>`; });
      st.drill.ok += ok; st.drill.n += Q.length; save(); toast(`${Q.length}問中${ok}問正解`);
      el.querySelector('.drill').nextElementSibling.innerHTML = `これまでの正解：<b>${st.drill.ok}</b> ／ ${st.drill.n}問`;
    };
    box.querySelector('.nextD').onclick = () => { st.drill.seed++; save(); drill(); };
  };
  el.querySelectorAll('[data-v]').forEach((i) => i.oninput = inv);
  el.querySelectorAll('[data-b]').forEach((i) => i.oninput = bz);
  inv(); bz(); drill();
}

// ---------------- ビジネスラボ（商品企画シート） ----------------
export function biz(el) {
  const ideas = sr(S.ideas).sort((a, b) => b.t - a.t);
  el.innerHTML = `<a class="back" href="#/lab">← ラボ</a>${h('ビジネスラボ', J('商品のアイデアを企画書にして、もうかるかどうかを計算します。企画書は講師にも届きます。', '商品・事業の企画書を作成し、月次の損益と損益分岐点を確認する。企画書は講師に共有される。'))}
  ${card(`<h2>企画書</h2>
    <label class="field"><span>企画の名前</span><input class="kin" data-i="title" maxlength="40"></label>
    <label class="field"><span>${J('お客さん（だれの）', '顧客')}</span><textarea class="kin" rows="2" data-i="who" maxlength="200"></textarea></label>
    <label class="field"><span>${J('困りごと', '課題')}</span><textarea class="kin" rows="2" data-i="pain" maxlength="200"></textarea></label>
    <label class="field"><span>${J('解決のしかた', '解決策と提供価値')}</span><textarea class="kin" rows="2" data-i="how" maxlength="200"></textarea></label>
    <label class="field"><span>${J('ほかとのちがい', '差別化（独自の評価軸）')}</span><textarea class="kin" rows="2" data-i="diff" maxlength="200"></textarea></label>
    <div class="formgrid">
      <label class="field"><span>価格（円）</span><input class="kin" type="number" min="0" data-n="price" value="${tier() === 'junior' ? 300 : 2000}"></label>
      <label class="field"><span>1個あたりの原価（円）</span><input class="kin" type="number" min="0" data-n="cost" value="${tier() === 'junior' ? 120 : 800}"></label>
      <label class="field"><span>1か月に売れる数</span><input class="kin" type="number" min="0" data-n="qty" value="${tier() === 'junior' ? 100 : 300}"></label>
      <label class="field"><span>1か月の固定費（円）</span><input class="kin" type="number" min="0" data-n="fixed" value="${tier() === 'junior' ? 10000 : 200000}"></label>
    </div><div class="pl"></div>
    <button class="kbtn wide sendI">${J('企画書を保存して講師に届ける', '企画書を登録して講師に共有')}</button>`, 'egg')}
  ${card(`<h2>これまでの企画</h2><ul class="klist">${ideas.map((i) => `<li><div class="tx"><b>${esc(i.title)}</b><small>${fmt(i.t)}${i.nums ? `・月の利益 ${yen(i.nums.profit)}・損益分岐点 ${i.nums.bep}個` : ''}</small><span>${esc([i.who, i.pain, i.how].filter(Boolean).join(' ／ '))}</span>${(i.comments || []).map((c) => `<div class="fb"><small>講師</small><p>${esc(c.text)}</p></div>`).join('')}</div></li>`).join('') || '<li class="muted">まだありません</li>'}</ul>`)}`;
  const calc = () => {
    const n = (k) => Math.max(0, +el.querySelector(`[data-n=${k}]`).value || 0); const price = n('price'), cost = n('cost'), qty = n('qty'), fixed = n('fixed');
    const unit = price - cost; const sales = price * qty; const gross = unit * qty; const profit = gross - fixed; const bep = unit > 0 ? Math.ceil(fixed / unit) : null;
    el.querySelector('.pl').innerHTML = `<table class="stable"><tbody><tr><td>売上</td><td>${yen(sales)}</td></tr><tr><td>原価</td><td>${yen(cost * qty)}</td></tr><tr><td>${J('粗利（売上−原価）', '売上総利益（粗利）')}</td><td>${yen(gross)}${sales ? `（${Math.round(gross / sales * 100)}%）` : ''}</td></tr><tr><td>固定費</td><td>${yen(fixed)}</td></tr>
      <tr><th>${J('1か月の利益', '営業利益（月）')}</th><th style="color:${profit >= 0 ? 'var(--mint-ink,#0b6e62)' : '#b4233c'}">${yen(profit)}</th></tr><tr><td>損益分岐点</td><td>${bep == null ? '価格が原価以下のため黒字になりません' : `月${bep}個`}</td></tr></tbody></table>`;
    return { price, cost, qty, fixed, profit, bep };
  };
  el.querySelectorAll('[data-n]').forEach((i) => i.oninput = calc); calc();
  el.querySelector('.sendI').onclick = async () => {
    const d = Object.fromEntries([...el.querySelectorAll('[data-i]')].map((x) => [x.dataset.i, x.value.trim()]));
    if (!d.title) { toast('企画の名前を入力してください'); return; } if (!(await guard(Object.values(d), 'ビジネスラボ'))) return;
    const nums = calc();
    S.ideas.push({ id: 'id' + Date.now(), kid: 'me', tier: tier(), t: Date.now(), ...d, price: `${nums.price}円`, to: '', nums, notes: [], comments: [] }); save(); toast('保存しました。講師に届きました。'); biz(el);
  };
}

// ---------------- 発表スタジオ ----------------
const OUTLINE = {
  junior: ['結論（何を提案するか）', '理由', '具体例・数字', 'お願い・これから'],
  middle: ['結論（何を提案するか）', '根拠（事実・数字）', '具体例', '予想される反論と回答', '提案・次の行動'],
  senior: ['課題（だれのどんな困りごと）', '解決策', '市場と顧客', '収益の仕組み', '差別化', 'お願い・次の行動'],
  pro: ['結論（何に・いくら・何が得られるか）', '課題と市場', '解決策と差別化', '収支・投資回収', 'リスクと対策', '実行計画'],
};
export function present(el) {
  const out = OUTLINE[tier()] || OUTLINE.senior; const mine = myTasks('present');
  el.innerHTML = `<a class="back" href="#/lab">← ラボ</a>${h('発表スタジオ', J('発表の原稿を講師に提出すると、評価とアドバイスが返ってきます。', '発表・提案の原稿を提出し、講師から評価とフィードバックを受ける。'))}
  ${card(`<label class="field"><span>発表のタイトル</span><input class="kin ptitle" maxlength="40"></label>
    ${out.map((o, i) => `<label class="field"><span>${i + 1}. ${esc(o)}</span><textarea class="kin" rows="2" data-o="${i}" maxlength="400"></textarea></label>`).join('')}
    <label class="field"><span>発表時間の目安</span><select class="kin ptime"><option>1分</option><option selected>3分</option><option>5分</option></select></label>
    <button class="kbtn wide sendP">講師に提出</button>`, 'mint')}
  ${card(`<h2>提出した発表</h2>${mine.map((k) => `<div class="task"><div class="row between"><small>${fmt(k.t)}</small><span class="tag ${TASK_STATUS[k.status]?.[1] || ''}">${TASK_STATUS[k.status]?.[0] || ''}</span></div><p class="ans">${esc(k.text)}</p>${(k.fb || []).map((f) => `<div class="fb"><small>講師・${fmt(f.t)}</small><p>${esc(f.text)}</p></div>`).join('')}</div>`).join('') || '<p class="muted">まだありません</p>'}`)}`;
  el.querySelector('.sendP').onclick = async () => {
    const title = val(el, '.ptitle'); const parts = [...el.querySelectorAll('[data-o]')].map((x) => x.value.trim());
    if (!title || parts.filter(Boolean).length < 2) { toast('タイトルと2項目以上を記入してください'); return; }
    if (!(await guard([title, ...parts], '発表スタジオ'))) return;
    const text = `【${title}】（${el.querySelector('.ptime').value}）\n` + out.map((o, i) => parts[i] ? `■${o}\n${parts[i]}` : '').filter(Boolean).join('\n');
    S.study.tasks.push({ id: 'tk' + Date.now(), kid: 'me', tier: tier(), unit: 'present', kind: 'present', text, t: Date.now(), status: 'submitted', fb: [] }); save();
    toast('提出しました。'); present(el);
  };
}
