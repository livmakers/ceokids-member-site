// 画面づくりの共通部品
import { D } from './data.js';
import { S, T, Tp, addCoins, checkProgress } from './store.js';
import { icon, mascot } from './art.js';
import { toast, sound, celebrate, bodyColor } from './fx.js';

export const place = (id) => D.places.places.find((p) => p.id === id);
export const me = (expr, size = 92) => mascot(expr, { size, wear: S.wearing, color: bodyColor(D) });
export const talk = (expr, html, small) => S.settings.tier === 'senior'
  ? `<div class="note-coach"><b class="lb">メンター</b><div>${html}</div></div>`
  : `<div class="talk${small || S.settings.tier === 'junior' ? ' small' : ''}"><div class="m">${me(expr, small || S.settings.tier === 'junior' ? 64 : 92)}</div><div class="bub">${html}</div></div>`;
export const back = (to = '#/home', label) => `<a class="back" href="${to}">${icon('island', { size: 26 })}${label || T('common.back')}</a>`;
export function phead(id, extra = '') {
  const p = place(id);
  return `${back()}<header class="phead"><div class="ic bg-${p.color}">${icon(p.icon, { size: 60 })}</div><div><h1>${T(p.name)}</h1><p>${T(p.desc)}</p></div></header>${extra}`;
}
export const isStd = () => S.settings.mode === 'std' || S.settings.tier === 'senior';
export const isSenior = () => S.settings.tier === 'senior';
export const t2 = (e, s, a) => T({ e, s, a });
export const p2 = (e, s, a) => Tp({ e, s, a });

// ごほうび：コイン＋お祝い（バッジ・検定）
export async function reward(amt, why) {
  if (amt > 0) { addCoins(amt, why); sound('coin'); toast(`${icon('coin', { size: 22 })} +${amt} ${T('home.coins')}！`); }
  document.dispatchEvent(new CustomEvent('kids:update'));
  const got = checkProgress();
  if (got.length) await celebrate(got, D);
  document.dispatchEvent(new CustomEvent('kids:update'));
}
export const val = (root, sel) => (root.querySelector(sel)?.value || '').trim();
