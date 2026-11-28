// 2. 検定ひろば：CEOキッズ検定 12級〜1級
import { D } from '../data.js';
import { S, T, metrics, currentKyu } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, t2, isStd } from '../ui.js';
import { esc } from '../util.js';

const kyuL = (k) => `${k}${isStd() ? '級' : 'きゅう'}`;

export function render(el) {
  const K = D.kentei; const m = metrics(); const cur = currentKyu();
  const next = [...K.levels].sort((a, b) => b.kyu - a.kyu).find((l) => !S.kenteiPassed[l.kyu]);
  el.innerHTML = `${phead('kentei')}
  ${talk(cur ? 'cheer' : 'normal', cur ? t2(`いまは **${kyuL(cur)}**！ つぎは ${next ? kyuL(next.kyu) : 'グランプリ'} だね`, `{今|いま}は**${kyuL(cur)}**！{次|つぎ}は${next ? kyuL(next.kyu) : 'グランプリ'}だね`) : t2('さいしょの 12きゅうを めざそう！', '{最初|さいしょ}の12{級|きゅう}を{目指|めざ}そう！'))}
  ${next ? `<section class="kcard egg"><h2>${t2('つぎの きゅうまで', '{次|つぎ}の{級|きゅう}まで')}：${kyuL(next.kyu)}</h2>
    ${Object.entries(next.req).map(([k, n]) => { const have = Math.min(m[k] || 0, n); return `<div style="margin:0 0 10px"><div class="row between"><b>${T(K.reqLabel[k])}</b><span>${have} / ${n}</span></div>
      <div style="height:16px;border-radius:99px;background:#fff"><div style="height:100%;border-radius:99px;background:var(--orange);width:${have / n * 100}%"></div></div></div>`; }).join('')}
    ${next.kyu === 1 ? `<p><b>${T(K.grandprix)}</b></p>` : ''}</section>` : `<section class="kcard egg center"><h2>${T(K.grandprix)}</h2></section>`}
  <section class="kcard"><h2>${t2('きゅうの かいだん', '{級|きゅう}の{階段|かいだん}')}</h2>
    <div class="grid3">${K.levels.map((l) => { const ok = S.kenteiPassed[l.kyu]; return `<div class="kcard ${ok ? 'mint' : 'cream'} center" style="margin:0;padding:10px;box-shadow:none">${icon(ok ? 'star' : 'plaza', { size: 36 })}<b style="display:block">${kyuL(l.kyu)}</b><small>${ok ? t2('ごうかく', '{合格|ごうかく}') : (next && l.kyu === next.kyu ? t2('チャレンジちゅう', 'チャレンジ{中|ちゅう}') : '—')}</small>${l.kyu === 1 ? `<small style="display:block">🏁 ${t2('グランプリ', 'グランプリ')}</small>` : ''}</div>`; }).join('')}</div></section>
  <section class="kcard"><h2>${t2('ごうかくしょう', '{合格証|ごうかくしょう}')}</h2>
    ${Object.keys(S.kenteiPassed).length ? Object.keys(S.kenteiPassed).map(Number).sort((a, b) => a - b).map((k) => `<div class="cert" style="border:6px double var(--orange-2);border-radius:18px;padding:16px;margin:0 0 12px;background:linear-gradient(135deg,#fffaf0,#fff1d6);text-align:center">
      <div class="muted">CEOキッズ${isStd() ? '検定' : 'けんてい'}</div><div style="font-family:var(--hand);font-size:1.8em;color:var(--orange-ink)">${kyuL(k)} ${t2('ごうかく', '{合格|ごうかく}')}</div>
      <div>${esc(S.profile.nickname)} ${t2('さん', 'さん')}</div><small class="muted">${new Date(S.kenteiPassed[k]).toLocaleDateString('ja-JP')}・${t2('サンプル', 'サンプル')}</small></div>`).join('') : `<p class="muted">${t2('ごうかくすると ここに カードが ならぶよ', '{合格|ごうかく}するとここにカードが{並|なら}ぶよ')}</p>`}</section>
  <p class="muted center">${T(K.note)}</p>`;
}
