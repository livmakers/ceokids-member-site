// 大人向け画面（保護者・先生・本部）の共通の枠。既存サイトの site.css（サイドバー＋本文）の見た目に合わせています。
import { D, loadData } from '../data.js';
import { S, load, onExternalChange, kidName } from '../store.js';
import { demoBar } from '../bar.js';
import { ensureMembers } from '../members.js';
import { detect, CAT_LABEL } from '../safety.js';
import { esc, plain, fmtFull } from '../util.js';

const LOGO = 'https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/logo.png';
export const P = (x) => plain(typeof x === 'string' ? x : (x?.s ?? x?.e ?? ''));
export { esc, kidName, fmtFull, detect, CAT_LABEL };

export async function boot({ id, label, who, nav, views }) {
  demoBar(id);
  const root = document.getElementById('root');
  try { await loadData(); await ensureMembers(); } catch {
    root.innerHTML = '<main class="main"><div class="notice error">データを読み込めませんでした。GitHub Pages かローカルのWebサーバーで開いてください。</div></main>'; return;
  }
  load();
  root.innerHTML = `<div class="shell"><div class="topbar"><img src="${LOGO}" alt="CEOキッズアカデミー"><button aria-expanded="false" class="menu">メニュー</button></div>
  <aside class="side"><a class="brand" href="#"><img src="${LOGO}" alt="CEOキッズアカデミー"><small>${esc(label)}</small></a>
    <nav>${nav.map((g) => `<div><div class="navlabel">${esc(g.label)}</div>${g.items.map(([h, t]) => `<a href="#${h}" data-h="${h}">${esc(t)}</a>`).join('')}</div>`).join('')}</nav>
    <div class="me"><b>${esc(who())}</b><div>${esc(S.classroom)}</div></div></aside>
  <main class="main" id="main" tabindex="-1"></main></div>`;
  root.querySelector('.menu').onclick = (e) => { const s = root.querySelector('.side'); s.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', s.classList.contains('open')); };
  const first = nav[0].items[0][0];
  const go = () => {
    const h = (location.hash || '#' + first).slice(1).split('/')[0] || first;
    root.querySelectorAll('.side nav a').forEach((a) => a.classList.toggle('on', a.dataset.h === h));
    root.querySelector('.side').classList.remove('open');
    const main = root.querySelector('#main');
    (views[h] || views[first])(main, () => go());
  };
  window.addEventListener('hashchange', go);
  onExternalChange(go);
  go();
}

export const head = (crumb, title, lead = '') => `<header class="pagehead"><div><div class="crumb">${esc(crumb)}</div><h1>${esc(title)}</h1>${lead ? `<p>${lead}</p>` : ''}</div></header>`;
export const flagHtml = (text) => {
  const r = detect(text);
  return r.ok ? esc(text) : `<mark style="background:#fdeeec;color:#c23a2b;padding:0 3px;border-radius:3px">${esc(text)}</mark> ${r.cats.map((c) => `<span class="tag warn">${CAT_LABEL[c]}</span>`).join('')}`;
};
export const statusTag = (st) => ({
  pending_parent: '<span class="tag offline">保護者の確認待ち</span>', pending_hq: '<span class="tag both">本部の承認待ち</span>',
  published: '<span class="tag online">公開中</span>', returned: '<span class="tag muted">差し戻し</span>',
}[st] || esc(st));
export const typeLabel = (t) => ({ idea: 'アイデアカード', stage: '発表' }[t] || t);
export const D_ = () => D;
