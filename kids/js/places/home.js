// ホーム＝「じぶんの島」：あいさつ・今日のひとこと・ミッション・コイン・連続来島・島マップ
import { D } from '../data.js';
import { S, T, Tp, tier, totalStars, currentKyu, adult, medalOf } from '../store.js';
import { icon, islandMap } from '../art.js';
import { talk, t2 } from '../ui.js';
import { todays } from './forest.js';
import { esc, dayKey, seeded } from '../util.js';

function greetKey() {
  const h = new Date().getHours();
  return h < 10 ? 'greet.morning' : h < 17 ? 'greet.day' : h < 21 ? 'greet.evening' : 'greet.night';
}

export function render(el) {
  const v = S.visits;
  const quotes = D.content.quotes;
  const q = quotes[Math.floor(seeded('q' + dayKey())() * quotes.length)];
  const { today } = todays();
  const next = today.find((m) => !S.missionsDone.some((d) => d.id === m.id && dayKey(new Date(d.t)) === dayKey())) || today[0];
  const allDone = today.every((m) => S.missionsDone.some((d) => d.id === m.id && dayKey(new Date(d.t)) === dayKey()));
  const places = D.places.places;
  el.innerHTML = `
  ${talk(v.welcomeBack ? 'surprise' : 'happy', `${v.welcomeBack ? T('home.welcomeback') + '<br>' : ''}${esc(S.profile.nickname)}${t2('さん', 'さん')}、${T(greetKey())}`)}
  <div class="stats"${adult() ? ' style="grid-template-columns:repeat(4,1fr)"' : ''}>
    <div class="stat">${icon('coin', { size: 30 })}<b>${S.coins}</b><span>${T('home.coins')}</span></div>
    <div class="stat">${icon('sprout', { size: 30 })}<b>${v.streak}${T('home.days')}</b><span>${T('home.streak')}</span></div>
    <div class="stat">${icon('island', { size: 30 })}<b>${v.total}${T('home.days')}</b><span>${T('home.total')}</span></div>
    ${adult() ? `<div class="stat"><b>${currentKyu() ? Tp(medalOf().name) + currentKyu() + '級' : '—'}</b><span>CEOキッズ検定</span></div>` : ''}
  </div>
  <section class="kcard egg"><h2 style="font-size:1em;margin:0 0 4px">${T('home.word')}</h2><p style="font-size:1.12em;margin:0"><b>${T(q)}</b></p></section>
  <section class="kcard mint"><div class="row between"><h2 style="font-size:1em;margin:0">${T('home.mission')}</h2>${allDone ? `<span class="tag mint">${t2('ぜんぶ クリア！', 'すべてクリア！')}</span>` : ''}</div>
    <div class="row" style="margin-top:6px;flex-wrap:nowrap"><div style="flex:none">${icon(next.icon || 'star', { size: 54 })}</div><div style="flex:1"><b>${T(next.title)}</b><br><small class="muted">+${next.coins} ${T('home.coins')}</small></div>
    <a class="kbtn small" href="#/forest/${next.id}">${t2('あそぶ', '{挑戦|ちょうせん}する', '取り組む')}</a></div></section>
  ${tier() === 'kids' ? mapHtml(places) + gridHtml(places) : tier() === 'junior' ? gridHtml(places, T('home.map')) + `<details class="kcard"><summary><b>${T({ e: 'しまの ちずで みる', s: '{島|しま}マップで{見|み}る' })}</b></summary>${mapHtml(places)}</details>` : listHtml(places)}
  <p class="center muted">${T('app.sample')}</p>`;
}

function mapHtml(places) {
  return `<h2 style="margin:4px 4px 8px">${T('home.map')}</h2><div class="map-wrap">${islandMap(places, Tp('app.title'))}
    ${places.map((p, i) => `<a class="spot" href="#/${p.id}" style="left:${p.x / 4}%;top:${p.y / 5.6}%" aria-label="${i + 1}. ${esc(Tp(p.name))}"><span class="num" aria-hidden="true">${i + 1}</span><span class="lb" aria-hidden="true">${T(p.name)}</span></a>`).join('')}</div>`;
}
function gridHtml(places, title) {
  return `<section class="kcard"><h2 style="font-size:1em">${title || T({ e: 'しまの ばしょ いちらん', s: '{島|しま}の{場所|ばしょ}{一覧|いちらん}' })}</h2>
    <div class="grid3">${places.map((p, i) => `<a href="#/${p.id}" class="kcard ${p.color} center" style="margin:0;padding:10px 6px;text-decoration:none;color:inherit;box-shadow:var(--shadow-s)">${icon(p.icon, { size: 44 })}<div style="font-size:.8em;font-weight:700;line-height:1.4">${i + 1}. ${T(p.name)}</div></a>`).join('')}</div></section>`;
}
function listHtml(places) {
  return `<section class="kcard"><h2>${T('home.map')}</h2><ul class="klist">${places.map((p) => `<li><div class="ic bg-${p.color}">${icon(p.icon, { size: 36 })}</div><div class="tx"><b>${T(p.name)}</b><small>${T(p.desc)}</small></div><a class="kbtn small sub" href="#/${p.id}">開く</a></li>`).join('')}</ul></section>`;
}
