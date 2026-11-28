// 10. 未来年表：いまやること → 3年後 → 10年後 を、絵とことばで年表の線上に置く
import { D } from '../data.js';
import { S, T, save } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2, p2 } from '../ui.js';
import { guard, sound, confetti } from '../fx.js';
import { esc } from '../util.js';

const SLOTS = [
  { k: 'now', e: 'いま やる こと', s: '{今|いま}やること', ph: 'れい：まいにち こまりごとを 1つ みつける', color: 'mint' },
  { k: 'y3', e: '3ねんごの じぶん', s: '3{年後|ねんご}の{自分|じぶん}', ph: 'れい：ちいさな おみせを ひらいている', color: 'egg' },
  { k: 'y10', e: '10ねんごの じぶんの かいしゃ', s: '10{年後|ねんご}の{自分|じぶん}の{会社|かいしゃ}', ph: 'れい：まちの こまりごとを かいけつする かいしゃ', color: 'peach' },
];

export function render(el) {
  const F = S.future;
  el.innerHTML = `${phead('future')}
  ${talk('think', t2('えを えらんで、ことばで かいてみよう。せんの うえに ならぶよ。', '{絵|え}を{選|えら}んで、{言葉|ことば}で{書|か}いてみよう。{線|せん}の{上|うえ}に{並|なら}ぶよ。'), true)}
  <label class="field kcard"><span>${t2('10ねんごの かいしゃの なまえ', '10{年後|ねんご}の{会社|かいしゃ}の{名前|なまえ}')}</span><input class="kin" data-c="company" maxlength="24" value="${esc(F.company || '')}"></label>
  <div class="timeline" style="position:relative;padding-left:34px">
    <div aria-hidden="true" style="position:absolute;left:14px;top:10px;bottom:10px;width:6px;border-radius:6px;background:linear-gradient(var(--mint-2),var(--egg-2),var(--peach-2))"></div>
    ${SLOTS.map((sl) => `<section class="kcard ${sl.color}" style="position:relative"><span aria-hidden="true" style="position:absolute;left:-30px;top:22px;width:22px;height:22px;border-radius:50%;background:#fff;border:5px solid var(--orange)"></span>
      <h2 style="margin:0 0 6px">${T(sl)}</h2>
      <div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="pv" style="flex:none;width:76px;height:76px;background:#fff;border-radius:20px;display:grid;place-items:center">${F[sl.k].icon ? icon(F[sl.k].icon, { size: 64 }) : '<span class="muted">?</span>'}</div>
      <textarea class="kin" data-s="${sl.k}" maxlength="120" style="min-height:76px" placeholder="${p2(sl.ph, sl.ph)}">${esc(F[sl.k].text)}</textarea></div>
      <div class="choice" style="margin-top:8px" role="group" aria-label="${p2('え を えらぶ', '絵を選ぶ')}">${D.content.futureIcons.map((ic) => `<button class="pill" style="padding:2px 6px" data-slot="${sl.k}" data-ic="${ic}" aria-pressed="${F[sl.k].icon === ic}" aria-label="${ic}">${icon(ic, { size: 30 })}</button>`).join('')}</div></section>`).join('')}
  </div>
  <button class="kbtn wide go">${t2('ねんぴょうを ほぞん', '{年表|ねんぴょう}を{保存|ほぞん}')}</button><div class="finish"></div>`;
  el.querySelectorAll('[data-ic]').forEach((b) => b.onclick = () => { F[b.dataset.slot].icon = b.dataset.ic; save(); sound('tap'); const keep = [...el.querySelectorAll('[data-s]')].map((t) => [t.dataset.s, t.value]); render(el); keep.forEach(([k, v]) => { el.querySelector(`[data-s=${k}]`).value = v; }); });
  el.querySelector('.go').onclick = async () => {
    const texts = [...el.querySelectorAll('[data-s]')].map((t) => [t.dataset.s, t.value.trim()]);
    const company = el.querySelector('[data-c]').value.trim();
    if (!(await guard([company, ...texts.map((x) => x[1])], '未来年表'))) return;
    const first = !['now', 'y3', 'y10'].some((k) => F[k].text);
    texts.forEach(([k, v]) => { F[k].text = v; }); F.company = company; save();
    if (texts.some((x) => x[1])) { confetti(); await reward(first ? 20 : 0, 'みらい ねんぴょう'); }
    el.querySelector('.finish').innerHTML = talk('happy', t2('すてきな みらい！ ときどき みなおして かきかえて いいんだよ。', 'すてきな{未来|みらい}！ときどき{見直|みなお}して{書|か}き{換|か}えていいんだよ。'));
  };
}
