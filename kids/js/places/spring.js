// 5. ふりかえりの泉：学んだこと／おどろいたこと／つぎにやること → 成長アルバム・10年後への手紙
import { D } from '../data.js';
import { S, T, save, mine } from '../store.js';
import { phead, talk, reward, t2, p2, val } from '../ui.js';
import { guard, cheer, sound } from '../fx.js';
import { esc, fmt } from '../util.js';

export function render(el, sub) {
  if (sub === 'letter') return letter(el);
  const list = mine(S.reflections).sort((a, b) => b.t - a.t);
  el.innerHTML = `${phead('spring')}
  ${talk('normal', t2('きょうの じゅぎょうは どうだった？ スタンプだけでも OK だよ。', '{今日|きょう}の{授業|じゅぎょう}はどうだった？スタンプだけでもOKだよ。'))}
  <section class="kcard sky">
    <p><b>${t2('いまの きもち', '{今|いま}の{気持|きも}ち')}</b></p><div class="choice stamps">${D.content.reflectStamps.map((s) => `<button aria-pressed="false" style="font-size:1.4em" aria-label="スタンプ ${s}">${s}</button>`).join('')}</div><p></p>
    <label class="field"><span>① ${t2('まなんだ こと', '{学|まな}んだこと')}</span><input class="kin" data-k="learned" maxlength="80"></label>
    <label class="field"><span>② ${t2('おどろいた こと', 'おどろいたこと')}</span><input class="kin" data-k="surprised" maxlength="80"></label>
    <label class="field"><span>③ ${t2('つぎに やる こと', '{次|つぎ}にやること')}</span><input class="kin" data-k="next" maxlength="80"></label>
    <details><summary><b>${t2('じゅぎょうの アンケート（えらぶだけ）', '{授業|じゅぎょう}のアンケート（{選|えら}ぶだけ）')}</b></summary>
      <p>${t2('じゅぎょうは たのしかった？', '{授業|じゅぎょう}は{楽|たの}しかった？')}</p><div class="choice sat">${[1, 2, 3, 4, 5].map((n) => `<button aria-pressed="false" data-n="${n}" aria-label="${n}">${'★'.repeat(n)}</button>`).join('')}</div>
      <p>${t2('やってみたい こと', 'やってみたいこと')}</p><div class="choice wants">${D.content.surveyWants.map((w) => `<button aria-pressed="false">${esc(w)}</button>`).join('')}</div></details>
    <p></p><button class="kbtn sky wide go">${t2('いずみに ながす', '{泉|いずみ}に{流|なが}す')}</button></section>
  <div class="finish"></div>
  <section class="kcard"><div class="row between"><h2 style="margin:0">${t2('せいちょう アルバム', '{成長|せいちょう}アルバム')}（${list.length}）</h2><a class="kbtn small sub" href="#/spring/letter">✉ ${t2('10ねんごへの てがみ', '10{年後|ねんご}への{手紙|てがみ}')}</a></div>
    <ul class="klist">${list.map((r) => `<li><div class="ic bg-sky" style="font-size:1.6em">${esc(r.stamp || '🌱')}</div><div class="tx"><small>${fmt(r.t)}</small>
      ${r.learned ? `<b>① ${esc(r.learned)}</b>` : ''}${r.surprised ? `<b>② ${esc(r.surprised)}</b>` : ''}${r.next ? `<b>③ ${esc(r.next)}</b>` : ''}
      ${(r.comments || []).map((c) => `<span class="tag sky">✉ ${esc(c.text)}</span>`).join(' ')}</div></li>`).join('') || `<li class="muted">${t2('まだ ないよ', 'まだないよ')}</li>`}</ul></section>`;
  const one = (sel) => el.querySelectorAll(sel + ' button').forEach((b) => b.onclick = () => { el.querySelectorAll(sel + ' button').forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); sound('tap'); });
  one('.stamps'); one('.sat');
  el.querySelectorAll('.wants button').forEach((b) => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
  el.querySelector('.go').onclick = async () => {
    const d = Object.fromEntries([...el.querySelectorAll('[data-k]')].map((i) => [i.dataset.k, i.value.trim()]));
    const stamp = el.querySelector('.stamps [aria-pressed=true]')?.textContent || '';
    if (!stamp && !d.learned && !d.surprised && !d.next) { el.querySelector('.finish').innerHTML = talk('think', t2('スタンプか ひとことを えらんでね', 'スタンプかひとことを{選|えら}んでね'), true); return; }
    if (!(await guard(Object.values(d), 'ふりかえりの泉'))) return;
    S.reflections.push({ id: 'rf' + Date.now(), kid: 'me', t: Date.now(), stamp, ...d, comments: [] });
    const sat = +(el.querySelector('.sat [aria-pressed=true]')?.dataset.n || 0);
    const wants = [...el.querySelectorAll('.wants [aria-pressed=true]')].map((b) => b.textContent);
    if (sat || wants.length) S.survey.push({ kid: 'me', sat, wants, t: Date.now() });
    save();
    await reward(20, 'ふりかえり');
    render(el);
    el.querySelector('.finish').innerHTML = talk('happy', `${t2('ふりかえり ありがとう！ アルバムに はいったよ。', 'ふりかえりありがとう！アルバムに{入|はい}ったよ。')}<br>${cheer()}`);
  };
}

function letter(el) {
  const l = S.letter;
  el.innerHTML = `<a class="back" href="#/spring">← ${t2('いずみに もどる', '{泉|いずみ}に{戻|もど}る')}</a>
  <h1>✉ ${t2('10ねんごの じぶんへの てがみ', '10{年後|ねんご}の{自分|じぶん}への{手紙|てがみ}')}</h1>
  ${talk('think', t2('アルバムを みながら、10ねんごの じぶんに てがみを かこう。', 'アルバムを{見|み}ながら、10{年後|ねんご}の{自分|じぶん}に{手紙|てがみ}を{書|か}こう。'), true)}
  <section class="kcard" style="background:repeating-linear-gradient(#fff,#fff 34px,#f1e4cf 35px)"><textarea class="kin" maxlength="600" style="min-height:220px;background:transparent;border-style:dashed" placeholder="${p2('10ねんごの わたしへ。いまの わたしは…', '10{年後|ねんご}のわたしへ。{今|いま}のわたしは…')}">${esc(l?.text || '')}</textarea></section>
  <button class="kbtn wide go">${T('common.save')}</button>
  ${l ? `<p class="muted center">${t2('さいごに ほぞん', '{最後|さいご}に{保存|ほぞん}')}：${fmt(l.t)}</p>` : ''}<div class="finish"></div>`;
  el.querySelector('.go').onclick = async () => {
    const v = val(el, 'textarea'); if (!v) return;
    if (!(await guard(v, '10年後への手紙'))) return;
    const first = !S.letter; S.letter = { text: v, t: Date.now() }; save();
    await reward(first ? 20 : 0, '10ねんごへの てがみ');
    el.querySelector('.finish').innerHTML = talk('happy', T('common.saved'), true);
  };
}
