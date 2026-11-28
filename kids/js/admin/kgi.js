// 成長指標（KGI・仮称）の表と入力フォーム（先生・保護者画面で共通）
import { D } from '../data.js';
import { S, save, tier } from '../store.js';
import { esc, fmtFull } from './common.js';

const pick = (who, last) => { const a = (S.kgi?.[who] || []).filter((x) => x.tier !== 'kids'); return last ? a[a.length - 1] : a[0]; };
export function kgiTable() {
  if (!S.study || S.settings.tier === 'kids') return '<div class="notice">成長指標（12能力）は小4以上の学習コースで記録します。</div>';
  const A = D.study.abilities; const tf = pick('teacher'), tl = pick('teacher', 1), sl = pick('self', 1), pl = pick('parent', 1);
  const c = (x, id) => x?.v?.[id] || '—';
  return `<div class="table-wrap"><table class="data"><thead><tr><th>能力</th><th>はじめ（講師）</th><th>現在（講師）</th><th>変化</th><th>本人</th><th>保護者</th></tr></thead><tbody>
    ${A.map((a) => { const f = tf?.v?.[a.id], l = tl?.v?.[a.id]; return `<tr><td><b>${a.id}</b> ${esc(a.name)}<br><small class="muted">${esc(a.desc)}</small></td><td>${c(tf, a.id)}</td><td>${c(tl, a.id)}</td><td>${f && l ? (l > f ? `<b style="color:#0b6e62">+${l - f}</b>` : '±0') : '—'}</td><td>${c(sl, a.id)}</td><td>${c(pl, a.id)}</td></tr>`; }).join('')}</tbody></table></div>
    <p class="muted">5段階：${D.study.kgi.map((k, i) => `${i + 1} ${esc(k)}`).join('／')}。${tl ? `講師の最新の観察：${fmtFull(tl.t)}` : ''}${tl?.note ? `<br>講師コメント：${esc(tl.note)}` : ''}<br>過去の本人との比較のためのもので、他の子どもとの比較や人格の評価には使いません。</p>`;
}
export function kgiForm(who, label) {
  const A = D.study.abilities; const last = pick(who, 1);
  return `<div class="kgiform"><div class="grid-kgi">${A.map((a) => `<label>${a.id} ${esc(a.name)}<select data-kgi="${a.id}"><option value="">—</option>${D.study.kgi.map((k, i) => `<option value="${i + 1}" ${last?.v?.[a.id] === i + 1 ? 'selected' : ''}>${i + 1} ${esc(k)}</option>`).join('')}</select></label>`).join('')}</div>
    <textarea rows="2" class="kgi-note" placeholder="${esc(label)}（任意）"></textarea><p style="margin:6px 0 0"><button class="btn accent small kgi-save">記録する</button></p></div>`;
}
export function wireKgi(el, who, rerender) {
  el.querySelector('.kgi-save')?.addEventListener('click', () => {
    const v = Object.fromEntries([...el.querySelectorAll('[data-kgi]')].filter((s) => s.value).map((s) => [s.dataset.kgi, +s.value]));
    if (!Object.keys(v).length) return;
    (S.kgi[who] ||= []).push({ t: Date.now(), tier: tier(), v, note: el.querySelector('.kgi-note').value.trim() });
    if (who === 'teacher') S.unreadComments = (S.unreadComments || 0) + 0; save(); rerender();
  });
}
