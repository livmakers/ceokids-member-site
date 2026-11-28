// 子ども画面の入口：画面の枠（上の帯・ヘッダー・下のタブ）と、場所の切り替え（#/home など）
import { D, loadData } from './data.js';
import { S, T, Tp, save, load, visit, unreadCount, checkProgress, onExternalChange, TIERS, GRADES, gradeIdx, setGrade, tierOfGrade, adult, TIER_ORDER, isStudy, COURSE, currentKyu, medalOf } from './store.js';
import { STUDY_ROUTES, STUDY_TABS, studyTitle, studyTabOf } from './study/study.js';
import { icon } from './art.js';
import { me } from './ui.js';
import { demoBar } from './bar.js';
import { watchFuri } from './furi.js';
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
    <a class="icon-btn ${n ? 'glow' : ''}" href="#/coach" aria-label="講師とのやり取り${n ? `（新着 ${n}件）` : ''}">${icon('letter', { size: 28 })}${n ? '<span class="dot"></span>' : ''}</a>`;
    return;
  }
  const face = adult() ? `<span aria-hidden="true" style="width:40px;height:40px;border-radius:50%;background:#082579;color:#fff;display:grid;place-items:center;font-weight:700">${esc(S.profile.nickname.slice(0, 1))}</span>` : me('normal', 44);
  $('#khead').innerHTML = `<a class="me" href="#/note" aria-label="マイページ">${face}<span><b>${esc(S.profile.nickname)}</b><small>${T('app.title')}</small></span></a>
    <span class="sp"></span>
    <span class="coin-chip" aria-label="コイン ${S.coins}">${icon('coin', { size: 26 })}<span>${S.coins}</span></span>
    <a class="icon-btn ${n ? 'glow' : ''}" href="#/post" aria-label="せんせいポスト${n ? `（あたらしい てがみ ${n}つ）` : ''}">${icon('letter', { size: 30 })}${n ? '<span class="dot"></span>' : ''}</a>`;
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
  if (!S.profile.grade) return onboarding();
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

// プレビュー用：学年を切り替えると、パートが自動で変わる様子を確かめられる
function tierSwitch() {
  const el = document.createElement('div'); el.className = 'tier-switch'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', '学年切替（プレビュー用）');
  const draw = () => {
    const gi = gradeIdx();
    el.innerHTML = `<label>プレビュー：学年 <select aria-label="学年">${gi == null ? '<option value="">未登録</option>' : ''}${GRADES.map((g, i) => `<option value="${i}" ${i === gi ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
      <span>→ パート：<b>${TIERS[S.settings.tier]}</b>（自動）</span><button type="button" class="redo">学年選びからやり直す</button>`;
  };
  el.addEventListener('change', (e) => { if (e.target.value === '') return; setGrade(+e.target.value); draw(); applySettings(); location.hash = '#/home'; route(); });
  el.addEventListener('click', (e) => { if (!e.target.closest('.redo')) return; delete S.profile.grade; save(); draw(); route(); });
  document.querySelector('.demo-bar').after(el); draw();
  document.addEventListener('kids:settings', draw);
  document.addEventListener('kids:grade', draw);
}

// 最初の1回だけ：学年を選ぶ（本番では保護者がアカウント登録時に入力）
function onboarding() {
  const view = $('#view');
  $('#tabbar').innerHTML = ''; $('#khead').innerHTML = '';
  view.innerHTML = `<section class="kcard center" style="margin-top:16px">${me('happy', 110)}
    <h1>CEOキッズへようこそ</h1><p>学年を選んでください（いまの がくねんを えらんでね）<br><small class="muted">学年に合わせて、画面と学習内容が自動で切り替わります。毎年4月に自動で進級します。</small></p>
    <div class="grid3" style="margin-top:12px">${GRADES.map((g, i) => `<button class="kbtn ${({ kids: '', junior: 'sky', middle: 'mint', senior: 'mint', pro: 'sky' })[tierOfGrade(i)]} small" data-g="${i}" style="width:100%">${g}</button>`).join('')}</div>
    <p class="muted" style="margin-top:14px">年長〜小3：しまコース（遊びながら学ぶ）／ 小4〜小6：スタンダード学習コース ／ 中学生：ビジネス基礎コース ／ 高校生：ビジネス応用コース ／ 大学生・社会人：実務コース</p></section>`;
  view.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => { setGrade(+b.dataset.g); applySettings(); document.dispatchEvent(new CustomEvent('kids:grade')); location.hash = '#/home'; route(); });
}

async function main() {
  demoBar('kids');
  try { await loadData(); } catch (e) {
    $('#view').innerHTML = `<div class="kcard peach"><b>データを読み込めませんでした。</b><p>GitHub Pages か、ローカルのWebサーバー（例：<code>python3 -m http.server</code>）で開いてください。ファイルを直接ダブルクリックで開くと読み込めません。</p></div>`;
    return;
  }
  load(); applySettings(); tierSwitch(); watchFuri(document.body);
  visit();
  window.addEventListener('hashchange', route);
  document.addEventListener('kids:update', header);
  document.addEventListener('kids:settings', () => { applySettings(); route(); });
  onExternalChange(() => { applySettings(); route(); });
  route();
  const got = checkProgress(); if (got.length) celebrate(got, D).then(header);
}
main();
