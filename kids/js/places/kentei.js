// 2. 検定ひろば：CEOキッズ検定 12級〜1級。パートごとにメダルの色が変わり、合格した級は積み上がる。
import { D } from '../data.js';
import { S, T, Tp, metrics, currentKyu, kenteiLevels, passed, medalOf, tier, TIERS, TIER_ORDER, totalPassed, yearsIn } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, t2, isStd } from '../ui.js';
import { esc } from '../util.js';

const kyuL = (k) => `${k}${isStd() ? '級' : 'きゅう'}`;
const medal = (t, size = 40) => { const md = medalOf(t); return `<span aria-hidden="true" style="display:inline-grid;place-items:center;width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 12%,${md.color} 60%);border:3px solid ${md.color};color:#fff;font-weight:700;font-size:${size / 2.6}px;flex:none">★</span>`; };
const mName = (t) => Tp(medalOf(t).name);

export function render(el) {
  const K = D.kentei; const LV = kenteiLevels(); const m = metrics(); const cur = currentKyu(); const P = passed(); const md = medalOf();
  const next = [...LV].sort((a, b) => b.kyu - a.kyu).find((l) => !P[l.kyu]);
  const shelf = TIER_ORDER.map((t) => { const n = Object.keys(S.kenteiPassed[t] || {}).length; const c = currentKyu(t); return { t, n, c }; });
  el.innerHTML = `${phead('kentei')}
  ${talk(cur ? 'cheer' : 'normal', cur ? t2(`いまは **${mName()} ${kyuL(cur)}**！ つぎは ${next ? kyuL(next.kyu) : 'グランプリ'} だね`, `{今|いま}は**${mName()}${kyuL(cur)}**！{次|つぎ}は${next ? kyuL(next.kyu) : 'グランプリ'}だね`, `現在：**${mName()}${kyuL(cur)}**。次は${next ? kyuL(next.kyu) : 'グランプリ'}です。`) : t2(`さいしょの ${mName()} 12きゅうを めざそう！`, `{最初|さいしょ}の${mName()}12{級|きゅう}を{目指|めざ}そう！`, `まずは${mName()}12級を目指しましょう。`))}
  <section class="kcard"><h2>${t2('メダルの たな', 'メダルの{棚|たな}', 'メダルの積み上げ')}</h2>
    <p class="muted" style="margin-top:0">${t2(`CEOキッズ ${yearsIn()}ねんめ。がくねんが あがると メダルの いろも かわるよ。コインと ごうかくは ずっと のこるよ。`, `CEOキッズ${yearsIn()}{年目|ねんめ}。{学年|がくねん}が{上|あ}がるとメダルの{色|いろ}が{変|か}わります。コインと{合格|ごうかく}はずっと{引|ひ}き{継|つ}がれます。`, `在籍${yearsIn()}年目・合格した級 合計${totalPassed()}。パートが上がるとメダルの色が上がり、コイン・バッジ・合格記録はすべて引き継がれます。`)}</p>
    <div class="grid2">${shelf.map(({ t, n, c }) => `<div class="kcard center" style="margin:0;padding:10px;box-shadow:none;background:${medalOf(t).bg};${t === tier() ? `outline:3px solid ${medalOf(t).color}` : (n ? '' : 'opacity:.55')}">
      ${medal(t, 44)}<b style="display:block">${mName(t)}</b><small style="display:block">${esc(TIERS[t])}</small><small>${n ? `${t2('さいこう', '{最高|さいこう}', '最高')} ${kyuL(c)}（${n}/12）` : (t === tier() ? t2('チャレンジちゅう', 'チャレンジ{中|ちゅう}', '挑戦中') : '—')}</small></div>`).join('')}</div></section>
  ${next ? `<section class="kcard egg"><h2>${t2('つぎの きゅうまで', '{次|つぎ}の{級|きゅう}まで', '次の級まで')}：${mName()} ${kyuL(next.kyu)}</h2>${next.topic ? `<p>${t2('テーマ', 'テーマ')}：<b>${T(next.topic)}</b></p>` : ''}
    ${Object.entries(next.req).map(([k, n]) => { const have = Math.min(m[k] || 0, n); return `<div style="margin:0 0 10px"><div class="row between"><b>${T(K.reqLabel[k])}</b><span>${have} / ${n}</span></div>
      <div style="height:16px;border-radius:99px;background:#fff"><div style="height:100%;border-radius:99px;background:${md.color};width:${have / n * 100}%"></div></div></div>`; }).join('')}
    ${next.kyu === 1 ? `<p><b>${T(K.grandprix)}</b></p>` : ''}</section>` : `<section class="kcard egg center"><h2>${T(K.grandprix)}</h2></section>`}
  <section class="kcard"><h2>${mName()} ${t2('きゅうの かいだん', '{級|きゅう}の{階段|かいだん}', 'の級と学ぶテーマ')}</h2>
    <div class="grid3">${LV.map((l) => { const ok = P[l.kyu]; return `<div class="kcard ${ok ? 'mint' : 'cream'} center" style="margin:0;padding:10px;box-shadow:none">${ok ? medal(tier(), 34) : icon('plaza', { size: 36 })}<b style="display:block">${kyuL(l.kyu)}</b>${l.topic ? `<small style="display:block;line-height:1.35">${T(l.topic)}</small>` : ''}<small>${ok ? t2('ごうかく', '{合格|ごうかく}') : (next && l.kyu === next.kyu ? t2('チャレンジちゅう', 'チャレンジ{中|ちゅう}', '挑戦中') : '—')}</small>${l.kyu === 1 ? `<small style="display:block">🏁 ${t2('グランプリ', 'グランプリ')}</small>` : ''}</div>`; }).join('')}</div></section>
  <section class="kcard"><h2>${t2('ごうかくしょう', '{合格証|ごうかくしょう}')}</h2>
    ${totalPassed() ? [...TIER_ORDER].reverse().flatMap((t) => Object.keys(S.kenteiPassed[t] || {}).map(Number).sort((a, b) => a - b).map((k) => `<div class="cert" style="border:6px double ${medalOf(t).color};border-radius:18px;padding:16px;margin:0 0 12px;background:${medalOf(t).bg};text-align:center">
      <div class="muted">CEOキッズ${isStd() ? '検定' : 'けんてい'}・${esc(TIERS[t])}</div><div style="font-family:var(--hand);font-size:1.8em;color:${medalOf(t).color}">${mName(t)} ${kyuL(k)} ${t2('ごうかく', '{合格|ごうかく}')}</div>
      <div>${esc(S.profile.nickname)} ${t2('さん', 'さん')}</div><small class="muted">${new Date(S.kenteiPassed[t][k]).toLocaleDateString('ja-JP')}・${t2('サンプル', 'サンプル')}</small></div>`)).join('') : `<p class="muted">${t2('ごうかくすると ここに カードが ならぶよ', '{合格|ごうかく}するとここにカードが{並|なら}ぶよ')}</p>`}</section>
  <p class="muted center">${T(K.note)}</p>`;
}
