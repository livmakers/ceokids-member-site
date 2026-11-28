// 子ども画面の入口：画面の枠（上の帯・ヘッダー・下のタブ）と、場所の切り替え（#/home など）
import { D, loadData } from './data.js';
import { S, T, Tp, load, visit, unreadCount, checkProgress, onExternalChange, TIERS, setTier } from './store.js';
import { icon } from './art.js';
import { me } from './ui.js';
import { demoBar } from './bar.js';
import { celebrate } from './fx.js';
import { esc, $ } from './util.js';
import * as home from './places/home.js';
import * as steps from './places/steps.js';
import * as kentei from './places/kentei.js';
import * as forest from './places/forest.js';
import * as field from './places/field.js';
import * as spring from './places/spring.js';
import * as company from './places/company.js';
import * as zukan from './places/zukan.js';
import * as museum from './places/museum.js';
import * as stage from './places/stage.js';
import * as future from './places/future.js';
import * as post from './places/post.js';
import * as note from './places/note.js';

const ROUTES = { home, steps, kentei, forest, field, spring, company, zukan, museum, stage, future, post, note };
const TABS = [['home', 'island', 'tab.home'], ['forest', 'forest', 'tab.forest'], ['field', 'sprout', 'tab.field'], ['post', 'letter', 'tab.post'], ['note', 'note', 'tab.note']];

function applySettings() {
  const b = document.body;
  b.classList.toggle('mode-easy', S.settings.mode !== 'std' && S.settings.tier === 'kids');
  ['kids', 'junior', 'senior'].forEach((t) => b.classList.toggle('tier-' + t, S.settings.tier === t));
  b.classList.toggle('no-furi', !S.settings.furi);
  b.classList.toggle('still', !!S.settings.still);
  document.documentElement.lang = 'ja';
}

function header() {
  const n = unreadCount();
  const face = S.settings.tier === 'senior' ? `<span aria-hidden="true" style="width:40px;height:40px;border-radius:50%;background:#082579;color:#fff;display:grid;place-items:center;font-weight:700">${esc(S.profile.nickname.slice(0, 1))}</span>` : me('normal', 44);
  $('#khead').innerHTML = `<a class="me" href="#/note" aria-label="マイページ">${face}<span><b>${esc(S.profile.nickname)}</b><small>${T('app.title')}</small></span></a>
    <span class="sp"></span>
    <span class="coin-chip" aria-label="コイン ${S.coins}">${icon('coin', { size: 26 })}<span>${S.coins}</span></span>
    <a class="icon-btn ${n ? 'glow' : ''}" href="#/post" aria-label="せんせいポスト${n ? `（あたらしい てがみ ${n}つ）` : ''}">${icon('letter', { size: 30 })}${n ? '<span class="dot"></span>' : ''}</a>`;
}
function tabs(cur) {
  $('#tabbar').innerHTML = `<nav aria-label="メインメニュー">${TABS.map(([id, ic, label]) => `<a href="#/${id}" ${cur === id ? 'aria-current="page"' : ''}>${icon(ic, { size: 30 })}<span>${T(label)}</span></a>`).join('')}</nav>`;
}

// 背景の透かし写真：ファイルがあれば淡く表示、無ければグラデーション＋SVG柄のまま
const photoCache = {};
function photo(route) {
  const name = D.photos.byPlace[route] || D.photos.default;
  const el = $('#bgphoto');
  const show = (ok) => { el.classList.toggle('on', ok); if (ok) el.style.backgroundImage = `url("assets/photos/${name}")`; };
  if (name in photoCache) return show(photoCache[name]);
  const img = new Image(); img.decoding = 'async';
  img.onload = () => { photoCache[name] = true; show(true); };
  img.onerror = () => { photoCache[name] = false; show(false); };
  img.src = `assets/photos/${name}`;
}

function route() {
  const [, r = 'home', sub] = (location.hash || '#/home').split('/');
  const mod = ROUTES[r] || home;
  const view = $('#view');
  view.classList.remove('view-in'); void view.offsetWidth; view.classList.add('view-in');
  mod.render(view, sub);
  tabs(TABS.some(([id]) => id === r) ? r : (r === 'home' ? 'home' : ''));
  header(); photo(r);
  const p = D.places.places.find((x) => x.id === r);
  document.title = `${p ? Tp(p.name) + '｜' : ''}CEOキッズ 会員サイト（${TIERS[S.settings.tier]}・プレビュー）`;
  window.scrollTo({ top: 0 });
  view.focus({ preventScroll: true });
}

function tierSwitch() {
  const el = document.createElement('div'); el.className = 'tier-switch'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'パート切替（プレビュー用）');
  const draw = () => { el.innerHTML = `<span>パート切替（プレビュー用）：</span>${Object.entries(TIERS).map(([k, v]) => `<button data-t="${k}" aria-pressed="${S.settings.tier === k}">${v}</button>`).join('')}`; };
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; setTier(b.dataset.t); draw(); applySettings(); location.hash = '#/home'; route(); });
  document.querySelector('.demo-bar').after(el); draw();
  document.addEventListener('kids:settings', draw);
}

async function main() {
  demoBar('kids');
  try { await loadData(); } catch (e) {
    $('#view').innerHTML = `<div class="kcard peach"><b>データを読み込めませんでした。</b><p>GitHub Pages か、ローカルのWebサーバー（例：<code>python3 -m http.server</code>）で開いてください。ファイルを直接ダブルクリックで開くと読み込めません。</p></div>`;
    return;
  }
  load(); applySettings(); tierSwitch();
  visit();
  window.addEventListener('hashchange', route);
  document.addEventListener('kids:update', header);
  document.addEventListener('kids:settings', () => { applySettings(); route(); });
  onExternalChange(() => { applySettings(); route(); });
  route();
  const got = checkProgress(); if (got.length) celebrate(got, D).then(header);
}
main();
