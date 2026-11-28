// 大人向け画面（保護者・先生・本部）の共通の枠。既存サイトの site.css（サイドバー＋本文）の見た目に合わせています。
import { D, loadData } from '../data.js';
import { S, load, onExternalChange, kidName } from '../store.js';
import { demoBar } from '../bar.js';
import { ensureMembers } from '../members.js';
import { detect, CAT_LABEL } from '../safety.js';
import { esc, plain, fmtFull } from '../util.js';

const LOGO = 'https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/logo.png';
// 既存の本部・教室画面（honbu/・kyoshitsu/）と同じサイドバー。'.html' を含む項目は既存画面へのリンク。
export const SITE_NAV = {
  hq: { label: '本部管理', items: [['../honbu/admin.html', '管理トップ'], ['../honbu/admin__classrooms.html', '教室・アカウント'], ['../honbu/admin__courses.html', 'コース'], ['../honbu/admin__broadcast.html', '一斉配信'], ['../honbu/admin__contracts.html', '契約書'], ['../honbu/admin__articles.html', 'ノウハウ記事'], ['../honbu/admin__stages.html', '発表の場'], ['../honbu/admin__materials.html', '発信素材'], ['../honbu/admin__schedules.html', '全教室の日程'], ['../honbu/admin__inquiries.html', '問い合わせ']] },
  room: { label: '教室運営', items: [['../kyoshitsu/index.html', 'ホーム'], ['../kyoshitsu/board.html', '掲示板'], ['../kyoshitsu/classroom.html', '自教室の情報'], ['../kyoshitsu/schedule.html', '開催日程（3ヶ月）'], ['../kyoshitsu/reports.html', '実施報告・アンケート'], ['teacher.html', '子どもの対応（先生）']] },
  learn: { label: '学ぶ・伝える', items: [['../kyoshitsu/courses.html', 'コース一覧'], ['../kyoshitsu/faq.html', 'Q&A回答集'], ['../kyoshitsu/marketing.html', '集客ノウハウ'], ['../kyoshitsu/knowhow.html', 'ノウハウ共有'], ['../kyoshitsu/stages.html', '子どもの発表の場'], ['../kyoshitsu/materials.html', 'SNS発信素材']] },
  link: { label: 'つながる', items: [['../kyoshitsu/classrooms.html', '全国の加盟教室'], ['../kyoshitsu/contact.html', '本部へ問い合わせ'], ['../kyoshitsu/account.html', 'アカウント設定']] },
};
const ext = (h) => h.includes('.html');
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
    <nav>${nav.map((g) => `<div><div class="navlabel">${esc(g.label)}</div>${g.items.map(([h, t]) => (ext(h) ? `<a href="${h}">${esc(t)}</a>` : `<a href="#${h}" data-h="${h}">${esc(t)}</a>`)).join('')}</div>`).join('')}</nav>
    <div class="me"><b>${esc(who())}</b><div>${esc(S.classroom)}</div>${id === 'parent' ? '' : '<button type="button" class="logout">ログアウト</button>'}</div></aside>
  <main class="main" id="main" tabindex="-1"></main></div>`;
  root.querySelector('.logout')?.addEventListener('click', () => { try { localStorage.removeItem('ceokids.staff.v1'); } catch {} location.href = '../login.html'; });
  root.querySelector('.menu').onclick = (e) => { const s = root.querySelector('.side'); s.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', s.classList.contains('open')); };
  const first = nav.flatMap((g) => g.items).find(([h]) => !ext(h))[0];
  const go = () => {
    const h = (location.hash || '#' + first).slice(1).split(/[/?]/)[0] || first;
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
