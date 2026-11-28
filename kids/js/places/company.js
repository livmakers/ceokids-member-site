// 4. ミニ会社：社名・商品・値段・仕入れを決めて「今日のお店」を回す。お金と経営のしくみを体験。
import { D } from '../data.js';
import { S, T, Tp, save, tier } from '../store.js';
import { icon, mascot } from '../art.js';
import { phead, talk, reward, t2, me, back } from '../ui.js';
import { guard, sound, toast, confetti, bodyColor } from '../fx.js';
import { esc, clamp, fmt } from '../util.js';

const yen = (n) => `${n}${(S.settings.mode === 'std' || S.settings.tier === 'senior') ? '円' : 'えん'}`;
const P = (id) => D.shop.products.find((p) => p.id === id);
// 小4以上は「固定費（場所代）」も入れて、売れても赤字になる仕組みを学ぶ（ゲーム用の数字）
const FIXED = { kids: 0, junior: 200, senior: 400 };

function ensure() {
  if (!S.company) S.company = { name: '', product: 'lemonade', quality: 'normal', price: 120, stock: 20, money: D.shop.startMoney, days: [] };
  return S.company;
}

export function render(el, sub) {
  if (sub === 'shop') return shop(el);
  const c = ensure(); const p = P(c.product); const cost = p.cost[c.quality];
  el.innerHTML = `${phead('company')}
  <section class="kcard peach center">
    <div class="row" style="justify-content:center;align-items:flex-end;gap:0">${tier() === 'senior' ? '' : me('happy', 80)}<div>${shopArt()}</div></div>
    <h2 style="margin:0">${c.name ? esc(c.name) : t2('（かいしゃの なまえを きめよう）', '（{会社|かいしゃ}の{名前|なまえ}を{決|き}めよう）')}</h2>
    <p style="margin:0">${t2('かいしゃの おかね', '{会社|かいしゃ}のお{金|かね}')}：<b>${yen(c.money)}</b> <small class="muted">（${t2('ゲームの おかね', 'ゲームのお{金|かね}')}）</small></p></section>
  <section class="kcard"><h2>${t2('きょうの おみせの けいかく', '{今日|きょう}のお{店|みせ}の{計画|けいかく}')}</h2>
    <label class="field"><span>${t2('かいしゃの なまえ', '{会社名|かいしゃめい}')}</span><input class="kin" data-k="name" maxlength="20" value="${esc(c.name)}"></label>
    <div class="field"><span>${t2('しょうひん', '{商品|しょうひん}')}</span><div class="choice prod">${D.shop.products.map((x) => `<button aria-pressed="${x.id === c.product}" data-id="${x.id}">${T(x.name)}</button>`).join('')}</div></div>
    <div class="field"><span>${t2('ざいりょう', '{材料|ざいりょう}')}</span><div class="choice qual">${Object.entries(D.shop.quality).map(([k, q]) => `<button aria-pressed="${k === c.quality}" data-q="${k}">${T(q)}（${yen(p.cost[k])}/${p.unit}）</button>`).join('')}</div></div>
    <label class="field"><span>${t2('ねだん', '{値段|ねだん}')}：<b class="pv">${yen(c.price)}</b></span><input class="kin" type="range" min="10" max="400" step="10" value="${c.price}" data-k="price"></label>
    <label class="field"><span>${t2('しいれる かず', '{仕入|しい}れる{数|かず}')}：<b class="sv">${c.stock}</b>${esc(p.unit)}　<small>（${t2('しいれの おかね', '{仕入|しい}れのお{金|かね}')} <b class="cv">${yen(cost * c.stock)}</b>）</small></span><input class="kin" type="range" min="5" max="60" step="5" value="${c.stock}" data-k="stock"></label>
    <button class="kbtn wide open">${icon('shop', { size: 30 })} ${t2('おみせを ひらく！', 'お{店|みせ}を{開|ひら}く！')}</button></section>
  <div class="result"></div>
  ${c.days.length ? history(c) : ''}
  <section class="kcard egg"><div class="row between"><div><h2 style="margin:0">${t2('コインで かざりを かう', 'コインで{飾|かざ}りを{買|か}う')}</h2><small class="muted">${t2('ミッションで もらった コインが つかえるよ', 'ミッションでもらったコインが{使|つか}えるよ')}</small></div><a class="kbtn small" href="#/company/shop">${t2('おみせやさんへ', 'ショップへ')}</a></div></section>
  <section class="kcard cream"><b>${t2('おかねの しくみ', 'お{金|かね}のしくみ')}</b><p style="margin:0">${tier() === 'kids' ? t2('うりあげ（うれた おかね） − げんか（しいれの おかね） ＝ りえき（のこる おかね）', '{売上|うりあげ}（{売|う}れたお{金|かね}）−{原価|げんか}（{仕入|しい}れのお{金|かね}）＝{利益|りえき}（{残|のこ}るお{金|かね}）') : t2(null, `{売上|うりあげ}−{原価|げんか}＝{粗利|あらり}、{粗利|あらり}−{固定費|こていひ}（1{日|にち}${FIXED.junior}{円|えん}）＝{利益|りえき}`, `売上−売上原価＝売上総利益、売上総利益−固定費（1日${FIXED.senior}円）＝営業利益`)}</p></section>`;
  const upd = () => { const pp = P(c.product); el.querySelector('.pv').textContent = yen(c.price); el.querySelector('.sv').textContent = c.stock; el.querySelector('.cv').textContent = yen(pp.cost[c.quality] * c.stock); };
  el.querySelector('[data-k=price]').oninput = (e) => { c.price = +e.target.value; upd(); };
  el.querySelector('[data-k=stock]').oninput = (e) => { c.stock = +e.target.value; upd(); };
  el.querySelectorAll('.prod button').forEach((b) => b.onclick = () => { c.product = b.dataset.id; c.price = P(c.product).value; save(); render(el); });
  el.querySelectorAll('.qual button').forEach((b) => b.onclick = () => { c.quality = b.dataset.q; save(); render(el); });
  el.querySelector('.open').onclick = () => openShop(el);
}

async function openShop(el) {
  const c = S.company; const p = P(c.product);
  const name = el.querySelector('[data-k=name]').value.trim();
  if (name && !(await guard(name, 'ミニ会社の名前'))) return;
  c.name = name;
  const cost = p.cost[c.quality] * c.stock;
  if (cost > c.money) {
    el.querySelector('.result').innerHTML = `<div class="kcard peach">${talk('think', t2('しいれの おかねが たりないみたい。かずを へらすか、コインを しきんに しよう。', '{仕入|しい}れのお{金|かね}が{足|た}りないみたい。{数|かず}を{減|へ}らすか、コインを{資金|しきん}にしよう。'), true)}
      <div class="row"><button class="kbtn small fund" ${S.coins < 10 ? 'disabled' : ''}>${t2('10コイン → 200えん たす', '10コイン→200{円|えん}{足|た}す')}</button><button class="kbtn small sub restart">${t2('はじめから やりなおす', '{最初|さいしょ}からやり{直|なお}す')}</button></div></div>`;
    el.querySelector('.fund').onclick = () => { S.coins -= 10; S.coinLog.unshift({ t: Date.now(), amt: -10, why: 'ミニかいしゃの しきん' }); c.money += 200; save(); document.dispatchEvent(new CustomEvent('kids:update')); render(el); toast(t2('しきんを たしたよ', '{資金|しきん}を{足|た}したよ')); };
    el.querySelector('.restart').onclick = () => { c.money = D.shop.startMoney; save(); render(el); };
    return;
  }
  // お客さんの数：ちょうどいい値段（value）と比べて高いほど少なく、安いほど多い。天気でも変わる。
  const w = D.shop.weather[Math.floor(Math.random() * D.shop.weather.length)];
  const value = p.value * D.shop.quality[c.quality].boost;
  const r = c.price / value;
  const factor = clamp(1.5 - 0.85 * r, 0, 1.3);
  const demand = Math.max(0, Math.round(34 * w.mul * factor + (Math.random() * 6 - 3)));
  const sold = Math.min(c.stock, demand);
  const sales = sold * c.price; const fixed = FIXED[tier()]; const gross = sales - cost; const profit = gross - fixed;
  c.money += profit;
  const day = { t: Date.now(), w: w.id, price: c.price, stock: c.stock, demand, sold, sales, cost, fixed, profit, product: c.product };
  c.days.push(day); c.days = c.days.slice(-30); save();
  const tips = [];
  if (c.price <= p.cost[c.quality]) tips.push(t2('ねだんが げんかより やすいと、うれるほど おかねが へっちゃう。', '{値段|ねだん}が{原価|げんか}より{安|やす}いと、{売|う}れるほどお{金|かね}が{減|へ}っちゃう。'));
  else if (r > 1.4) tips.push(t2('ねだんが たかすぎて、おきゃくさんが すくなかったみたい。', '{値段|ねだん}が{高|たか}すぎて、お{客|きゃく}さんが{少|すく}なかったみたい。'));
  else if (r < 0.6) tips.push(t2('やすくて にんき！ でも 1こ あたりの りえきは すくないね。', '{安|やす}くて{人気|にんき}！でも1つあたりの{利益|りえき}は{少|すく}ないね。'));
  if (demand > c.stock) tips.push(t2(`うりきれ！ あと ${demand - c.stock}にん かいたかったよ。もっと しいれても よかったかも。`, `{売|う}り{切|き}れ！あと${demand - c.stock}{人|にん}{買|か}いたかったよ。もっと{仕入|しい}れてもよかったかも。`));
  else if (c.stock - sold >= c.stock * 0.3) tips.push(t2(`${c.stock - sold}${p.unit} うれのこった。しいれすぎると げんかが むだに なるよ。`, `${c.stock - sold}${p.unit}{売|う}れ{残|のこ}った。{仕入|しい}れすぎると{原価|げんか}がむだになるよ。`));
  if (c.quality === 'special') tips.push(t2('こだわりの ざいりょうで、たかくても かいたい ひとが ふえたよ。', 'こだわりの{材料|ざいりょう}で、{高|たか}くても{買|か}いたい{人|ひと}が{増|ふ}えたよ。'));
  if (fixed && gross > 0 && profit < 0) tips.push(t2(null, '{粗利|あらり}は出たけれど、{固定費|こていひ}を{払|はら}うと{赤字|あかじ}。もっと{売|う}る{数|かず}を{増|ふ}やすか、{値段|ねだん}を{見直|みなお}そう。', '粗利は出ていますが固定費を回収できていません。販売数（損益分岐点）か価格を見直しましょう。'));
  if (!tips.length && profit > 0) tips.push(t2('いい バランス！ ねだんと しいれが ぴったり。', 'いいバランス！{値段|ねだん}と{仕入|しい}れがぴったり。'));
  const coinsGet = 2 + (profit > 0 ? Math.min(20, Math.ceil(profit / 150)) : 0);
  sound(profit > 0 ? 'coin' : 'soft'); if (profit > 0) confetti();
  const unit = 50; // コイン1まい＝50えん（絵グラフ）
  const pic = (v, color) => { const n = Math.min(30, Math.round(Math.abs(v) / unit)); return `<span aria-hidden="true" style="letter-spacing:-2px;color:${color};word-break:break-all;display:inline-block;max-width:100%">${'●'.repeat(n) || '·'}</span>`; };
  render(el);
  el.querySelector('.result').innerHTML = `<section class="kcard ${profit >= 0 ? 'mint' : 'peach'}">
    <h2>${t2('きょうの けっか', '{今日|きょう}の{結果|けっか}')}（${T(w)}）</h2>
    <p>${t2('おきゃくさん', 'お{客|きゃく}さん')} ${demand}${t2('にん', '{人|にん}')}／${t2('うれた かず', '{売|う}れた{数|かず}')} ${sold}${esc(p.unit)}</p>
    <div class="pg"><p style="margin:0"><b>${t2('うりあげ', '{売上|うりあげ}')}</b> ${yen(sales)}<br>${pic(sales, '#f28520')}</p>
    <p style="margin:0"><b>${t2('げんか', '{原価|げんか}')}</b> ${yen(cost)}<br>${pic(cost, '#7cc0f0')}</p>
    ${fixed ? `<p style="margin:0"><b>${t2(null, '{固定費|こていひ}（{場所代|ばしょだい}）', '固定費（家賃など）')}</b> ${yen(fixed)}　<small class="muted">${t2(null, '{粗利|あらり}', '売上総利益')} ${yen(gross)}</small></p>` : ''}
    <p style="margin:0"><b>${fixed ? t2(null, '{利益|りえき}（{固定費|こていひ}を{引|ひ}いた{後|あと}）', '営業利益') : t2('りえき', '{利益|りえき}')}</b> <b style="font-size:1.3em;color:${profit >= 0 ? 'var(--mint-ink)' : 'var(--peach-ink)'}">${profit >= 0 ? '+' : ''}${yen(profit)}</b><br>${pic(profit, profit >= 0 ? '#3fae7a' : '#e8706a')}</p>
    <small class="muted">● = ${yen(unit)}</small></div>
    ${talk(profit >= 0 ? 'happy' : 'cheer', tips.join('<br>') + (profit < 0 ? '<br>' + t2('マイナスの ひも だいじな けいけん！ つぎは どこを かえる？', 'マイナスの{日|ひ}も{大切|たいせつ}な{経験|けいけん}！{次|つぎ}はどこを{変|か}える？') : ''), true)}</section>`;
  await reward(coinsGet, 'ミニかいしゃの えいぎょう');
}

function history(c) {
  const last = c.days.slice(-7); const max = Math.max(1, ...last.map((d) => Math.abs(d.profit)));
  return `<section class="kcard"><h2>${t2('さいきんの りえき', '{最近|さいきん}の{利益|りえき}')}</h2>
  <div style="display:flex;align-items:center;gap:6px;height:130px;border-bottom:2px solid var(--line)" role="img" aria-label="${Tp({ e: 'さいきん 7かいの りえきの グラフ', s: '最近7回の利益のグラフ' })}">
  ${last.map((d) => `<div style="flex:1;display:flex;flex-direction:column;justify-content:${d.profit >= 0 ? 'flex-end' : 'flex-start'};height:100%;${d.profit < 0 ? 'padding-top:65px' : 'padding-bottom:0'}"><div title="${d.profit}" style="height:${Math.abs(d.profit) / max * 60}px;background:${d.profit >= 0 ? '#8fdcae' : '#f5a3b4'};border-radius:8px"></div><small style="text-align:center;font-size:.6em">${d.profit}</small></div>`).join('')}
  </div><p class="muted">${t2('ひだりが むかし、みぎが さいきん', '{左|ひだり}が{前|まえ}、{右|みぎ}が{最近|さいきん}')}</p></section>`;
}

function shopArt() {
  const d = S.owned;
  return `<svg viewBox="0 0 160 120" width="170" aria-hidden="true">
    <rect x="20" y="44" width="120" height="70" rx="6" fill="#fff8ec" stroke="#5a3d2b" stroke-width="3"/>
    <path d="M12 46 L22 20 H138 L148 46 Z" fill="#f28520" stroke="#5a3d2b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M42 20 L36 46 M64 20 L62 46 M86 20 L88 46 M108 20 L114 46" stroke="#fff" stroke-width="8"/>
    <rect x="34" y="62" width="40" height="26" rx="3" fill="#bcdcfb" stroke="#5a3d2b" stroke-width="2"/>
    <rect x="90" y="62" width="34" height="52" fill="#ffe27a" stroke="#5a3d2b" stroke-width="2"/>
    ${d.includes('d_sign') ? `<rect x="46" y="2" width="68" height="18" rx="6" fill="#ffd54a" stroke="#5a3d2b" stroke-width="2"/><text x="80" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="#5a3d2b">OPEN</text>` : ''}
    ${d.includes('d_flag') ? `<path d="M12 46 L24 58 L36 46 L48 58 L60 46 L72 58 L84 46 L96 58 L108 46 L120 58 L132 46 L148 58" fill="none" stroke="#7cc0f0" stroke-width="3"/>` : ''}
    ${d.includes('d_flower') ? `<rect x="4" y="98" width="18" height="16" rx="3" fill="#c9925f"/><circle cx="13" cy="92" r="8" fill="#f5a3b4"/><circle cx="13" cy="92" r="3" fill="#ffd54a"/>` : ''}
    ${d.includes('d_lantern') ? `<g class="sway"><path d="M150 46 V54" stroke="#5a3d2b" stroke-width="2"/><ellipse cx="150" cy="64" rx="8" ry="11" fill="#e8706a" stroke="#5a3d2b" stroke-width="2"/></g>` : ''}
  </svg>`;
}

function shop(el) {
  el.innerHTML = `${back('#/company', t2('ミニかいしゃに もどる', 'ミニ{会社|がいしゃ}に{戻|もど}る'))}<h1>${t2('かざりと ふくの おみせ', '{飾|かざ}りと{服|ふく}のお{店|みせ}')}</h1>
  ${talk('happy', t2(`もっている コイン：**${S.coins}**。コインは、がんばった あかし。じぶんで つかいみちを きめよう！`, `{持|も}っているコイン：**${S.coins}**。コインはがんばったしるし。{自分|じぶん}で{使|つか}い{道|みち}を{決|き}めよう！`), true)}
  <div class="grid2">${D.shop.items.map((it) => { const have = S.owned.includes(it.id); const on = it.kind === 'wear' && S.wearing[it.slot];
    return `<div class="kcard ${have ? 'mint' : ''} center" style="margin:0">${it.kind === 'wear' ? mascot('happy', { size: 60, wear: { [it.slot]: true }, color: bodyColor(D) }) : icon(it.id === 'd_flower' ? 'flower' : it.id === 'd_sign' ? 'star' : it.id === 'd_lantern' ? 'heart' : 'map', { size: 56 })}
      <b style="display:block">${T(it.name)}</b><small>${it.kind === 'wear' ? t2('メブの ふく', 'メブの{服|ふく}') : t2('おみせの かざり', 'お{店|みせ}の{飾|かざ}り')}</small><p style="margin:4px 0">${icon('coin', { size: 18 })} ${it.price}</p>
      ${have ? (it.kind === 'wear' ? `<button class="kbtn small ${on ? 'sub' : ''}" data-wear="${it.id}">${on ? t2('はずす', '{外|はず}す') : t2('きる', '{着|き}る')}</button>` : `<span class="tag mint">${t2('かざったよ', '{飾|かざ}ったよ')}</span>`) : `<button class="kbtn small" data-buy="${it.id}" ${S.coins < it.price ? 'disabled' : ''}>${t2('かう', '{買|か}う')}</button>`}</div>`; }).join('')}</div>`;
  el.querySelectorAll('[data-buy]').forEach((b) => b.onclick = () => {
    const it = D.shop.items.find((x) => x.id === b.dataset.buy); if (S.coins < it.price) return;
    S.coins -= it.price; S.coinLog.unshift({ t: Date.now(), amt: -it.price, why: Tp(it.name) }); S.owned.push(it.id);
    if (it.kind === 'wear') S.wearing[it.slot] = true;
    save(); sound('coin'); confetti(); document.dispatchEvent(new CustomEvent('kids:update')); shop(el);
  });
  el.querySelectorAll('[data-wear]').forEach((b) => b.onclick = () => { const it = D.shop.items.find((x) => x.id === b.dataset.wear); S.wearing[it.slot] = !S.wearing[it.slot]; save(); document.dispatchEvent(new CustomEvent('kids:update')); shop(el); });
}
