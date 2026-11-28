// 子ども画面の入口：画面の枠（上の帯・ヘッダー・下のタブ）と、場所の切り替え（#/home など）
import { D, loadData } from './data.js';
import { S, T, Tp, save, load, visit, unreadCount, checkProgress, onExternalChange, TIERS, GRADES, gradeIdx, setGrade, tierOfGrade, adult, TIER_ORDER, isStudy, COURSE, currentKyu, medalOf } from './store.js';
import { STUDY_ROUTES, STUDY_TABS, studyTitle, studyTabOf } from './study/study.js';
import { icon } from './art.js';
import { me } from './ui.js';
import { demoBar } from './bar.js';
import { watchFuri } from './furi.js';
import { ensureMembers, current, logout, mustChange } from './members.js';
import { changePassword } from './login.js';
// ログインはサイト共通のトップ（../login.html）で行う。未ログインならそこへ戻す
const toLogin = () => location.replace('../login.html');
import { downloadReport } from './report.js';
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
  const b = document.body; b.classList.remove('login-page');
  b.classList.toggle('mode-easy', S.settings.mode !== 'std' && S.settings.tier === 'kids');
  TIER_ORDER.forEach((t) => b.classList.toggle('tier-' + t, S.settings.tier === t));
  if (['middle', 'pro'].includes(S.settings.tier)) b.classList.add('tier-senior'); // 中学生・大学生・社会人は高校生の見た目をベースにする
  b.classList.toggle('study', isStudy());
  b.classList.toggle('no-furi', !S.settings.furi);
  b.classList.toggle('still', !!S.settings.still);
  document.documentElement.lang = 'ja';
}

function header() {
  const n = unreadCount();
  if (isStudy()) {
    const k = currentKyu(); const md = medalOf();
    $('#khead').innerHTML = `<a class="me" href="#/account" aria-label="アカウント"><span aria-hidden="true" class="initial">${esc(S.profile.nickname.slice(0, 1))}</span><span><b>${esc(S.profile.nickname)}</b><small>CEOキッズ ${COURSE[S.settings.tier]}</small></span></a>
    <span class="sp"></span>${k ? `<a class="kyu-chip" href="#/record" style="--mc:${md.color}">${Tp(md.name)} ${k}級</a>` : ''}
    <button type="button" class="icon-btn pdf-btn" aria-label="プロフィールと進捗をPDFでダウンロード" title="PDFでダウンロード"><span class="pdf-ic" aria-hidden="true">PDF</span></button>
    <a class="icon-btn ${n ? 'glow' : ''}" href="#/coach" aria-label="講師とのやり取り${n ? `（新着 ${n}件）` : ''}">${icon('letter', { size: 28 })}${n ? '<span class="dot"></span>' : ''}</a>`;
    $('#khead .pdf-btn').onclick = downloadReport;
    return;
  }
  const face = adult() ? `<span aria-hidden="true" style="width:40px;height:40px;border-radius:50%;background:#082579;color:#fff;display:grid;place-items:center;font-weight:700">${esc(S.profile.nickname.slice(0, 1))}</span>` : me('normal', 44);
  $('#khead').innerHTML = `<a class="me" href="#/note" aria-label="マイページ">${face}<span><b>${esc(S.profile.nickname)}</b><small>${T('app.title')}</small></span></a>
    <span class="sp"></span>
    <span class="coin-chip" aria-label="コイン ${S.coins}">${icon('coin', { size: 26 })}<span>${S.coins}</span></span>
    <button type="button" class="icon-btn pdf-btn" aria-label="じぶんの きろくを PDFで ダウンロード" title="PDFでダウンロード"><span class="pdf-ic" aria-hidden="true">PDF</span></button>
    <a class="icon-btn ${n ? 'glow' : ''}" href="#/post" aria-label="せんせいポスト${n ? `（あたらしい てがみ ${n}つ）` : ''}">${icon('letter', { size: 30 })}${n ? '<span class="dot"></span>' : ''}</a>`;
  $('#khead .pdf-btn').onclick = downloadReport;
}
function tabs(cur) {
  const list = isStudy() ? STUDY_TABS : TABS;
  $('#tabbar').innerHTML = `<nav aria-label="メインメニュー">${list.map(([id, ic, label]) => `<a href="#/${id}" ${cur === id ? 'aria-current="page"' : ''}>${icon(ic, { size: isStudy() ? 26 : 30 })}<span>${isStudy() ? label : T(label)}</span></a>`).join('')}</nav>`;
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
  if (!current()) return toLogin();
  if (mustChange()) return changePassword(start, true);
  const [, r0 = 'home', sub] = (location.hash || '#/home').split('/');
  const study = isStudy(); const routes = study ? STUDY_ROUTES : ROUTES;
  const r = routes[r0] ? r0 : 'home'; const mod = routes[r];
  const got = checkProgress(); // パートが変わった直後なども、表示の前に級を確定させる
  const view = $('#view');
  view.classList.remove('view-in'); void view.offsetWidth; view.classList.add('view-in');
  mod.render(view, sub);
  const tabIds = (study ? STUDY_TABS : TABS).map(([id]) => id);
  tabs(tabIds.includes(r) ? r : (study ? (studyTabOf[r] ?? '') : ''));
  header(); if (study) $('#bgphoto').classList.remove('on'); else photo(r);
  const p = !study && D.places.places.find((x) => x.id === r);
  const name = study ? studyTitle[r] : (p ? Tp(p.name) : '');
  document.title = `${name ? name + '｜' : ''}CEOキッズ 会員サイト（${TIERS[S.settings.tier]}・プレビュー）`;
  window.scrollTo({ top: 0 });
  view.focus({ preventScroll: true });
  if (got.length) celebrate(got, D).then(header);
}

async function main() {
  demoBar('kids');
  try { await loadData(); await ensureMembers(); } catch (e) {
    $('#view').innerHTML = `<div class="kcard peach"><b>データを読み込めませんでした。</b><p>GitHub Pages か、ローカルのWebサーバー（例：<code>python3 -m http.server</code>）で開いてください。ファイルを直接ダブルクリックで開くと読み込めません。</p></div>`;
    return;
  }
  watchFuri(document.body);
  window.addEventListener('hashchange', () => { if (S && current()) route(); });
  document.addEventListener('kids:update', header);
  document.addEventListener('kids:settings', () => { applySettings(); route(); });
  document.addEventListener('kids:logout', () => { logout(); toLogin(); });
  onExternalChange(() => { if (!current()) return toLogin(); applySettings(); route(); });
  if (!current()) return toLogin();
  if (mustChange()) return changePassword(start, true);
  start();
}
// ログインしたら、その会員の学年のサイトに入る
function start() {
  load(); applySettings();
  visit();
  location.hash = location.hash && location.hash !== '#/' ? location.hash : '#/home';
  route();
  const got = checkProgress(); if (got.length) celebrate(got, D).then(header);
}
main();
