// 12. ぼうけんノート（マイページ）：バッジ・コイン履歴・成長アルバム・ニックネーム/アバター・表示切替
import { D } from '../data.js';
import { S, T, save, reset, mine, badgeN, metrics, TIERS, GRADES, gradeIdx, setGrade, adult, yearsIn, jukou } from '../store.js';
import { icon, mascot } from '../art.js';
import { phead, talk, t2, val } from '../ui.js';
import { guard, toast, sound } from '../fx.js';
import { esc, fmt } from '../util.js';

export function render(el) {
  const m = metrics();
  const refl = mine(S.reflections).sort((a, b) => b.t - a.t).slice(0, 6);
  el.innerHTML = `${phead('note')}
  <section class="kcard center">${mascot('happy', { size: 110, wear: S.wearing, color: D.content.avatarColors.find((c) => c.id === S.profile.color)?.body })}
    <h2 style="margin:0">${esc(S.profile.nickname)}</h2><p class="muted">${esc(S.classroom)}・${t2(`CEOキッズ ${yearsIn()}ねんめ`, `CEOキッズ${yearsIn()}{年目|ねんめ}`, `在籍${yearsIn()}年目`)}</p><p style="margin:0"><a class="kbtn small sub" href="#/kentei">${t2('メダルの たなを みる', 'メダルの{棚|たな}を{見|み}る', 'メダルと級を確認する')}</a></p></section>
  <section class="kcard egg"><h2>${t2('バッジ', 'バッジ')}（${Object.keys(S.badges).length}/${D.badges.badges.length}）</h2>
    <div class="grid3">${D.badges.badges.map((b) => { const got = S.badges[b.id]; const have = Math.min(m[b.rule.key] || 0, badgeN(b));
      return `<div class="kcard ${got ? b.color : 'cream'} center" style="margin:0;padding:10px 6px;box-shadow:none;${got ? '' : 'opacity:.75'}"><div style="${got ? '' : 'filter:grayscale(1)'}">${icon(b.icon, { size: 46 })}</div><b style="display:block;font-size:.8em;line-height:1.4">${T(b.name)}</b><small style="font-size:.7em">${got ? fmt(got) : `${have}/${badgeN(b)}`}</small></div>`; }).join('')}</div></section>
  <section class="kcard"><h2>${t2('なまえと すがた', '{名前|なまえ}と{姿|すがた}')}</h2>
    <label class="field"><span>${t2('ニックネーム', 'ニックネーム')}</span><input class="kin" data-k="nick" maxlength="12" value="${esc(S.profile.nickname)}"><small>${t2('ほんとうの なまえは つかわないでね', '{本名|ほんみょう}は{使|つか}わないでね')}</small></label>
    <div class="field"><span>${t2('メブの いろ', 'メブの{色|いろ}')}</span><div class="choice colors">${D.content.avatarColors.map((c) => `<button aria-pressed="${S.profile.color === c.id}" data-c="${c.id}"><span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${c.body};border:2px solid #5a3d2b;vertical-align:-2px"></span> ${esc(c.name)}</button>`).join('')}</div></div>
    <button class="kbtn wide savep">${T('common.save')}</button></section>
  <section class="kcard sky"><h2>${t2('ひょうじの せってい', '{表示|ひょうじ}の{設定|せってい}')}</h2>
    <div class="field"><span>${t2('がくねん', '{学年|がくねん}', '学年')}</span><b>${GRADES[gradeIdx()] ?? ''}</b><small>${t2('まいとし 4がつ1にちに がくねんが あがるよ', '{毎年|まいとし}4{月|がつ}1{日|にち}に{学年|がくねん}が{上|あ}がるよ', '学年は毎年4月1日に自動で上がります')}（${TIERS[S.settings.tier]}）</small></div>
    ${jukou()?.total ? `<div class="field"><span>${t2('きょうしつに きた かいすう', '{教室|きょうしつ}に{来|き}た{回数|かいすう}')}</span><b>${jukou().done} / ${jukou().total}</b><small>${t2(`あと ${jukou().left}かいで ゴール！`, `あと${jukou().left}{回|かい}でゴール！`)}</small></div>` : ''}
    ${adult() ? '' : `<div class="field"><span>${t2('もじ', '{文字|もじ}')}</span><div class="choice">
      <button aria-pressed="${S.settings.mode === 'easy'}" data-set="mode" data-v="easy">${t2('やさしい ひょうじ', 'やさしい{表示|ひょうじ}')}</button>
      <button aria-pressed="${S.settings.mode === 'std'}" data-set="mode" data-v="std">${t2('ふつう ひょうじ', 'ふつう{表示|ひょうじ}')}</button></div></div>`}
    <div class="field"><span>${t2('ふりがな', 'ふりがな')}</span><div class="choice"><button aria-pressed="${S.settings.furi}" data-set="furi" data-v="1">ON</button><button aria-pressed="${!S.settings.furi}" data-set="furi" data-v="0">OFF</button></div></div>
    <div class="field"><span>${t2('こうかおん（ちいさく なるよ）', '{効果音|こうかおん}（{小|ちい}さく{鳴|な}るよ）')}</span><div class="choice"><button aria-pressed="${S.settings.sound}" data-set="sound" data-v="1">ON</button><button aria-pressed="${!S.settings.sound}" data-set="sound" data-v="0">OFF</button></div></div>
    <div class="field"><span>${t2('うごき', '{動|うご}き')}</span><div class="choice"><button aria-pressed="${!S.settings.still}" data-set="still" data-v="0">${t2('うごく', '{動|うご}く')}</button><button aria-pressed="${!!S.settings.still}" data-set="still" data-v="1">${t2('とめる', '{止|と}める')}</button></div></div></section>
  <section class="kcard"><div class="row between"><h2 style="margin:0">${t2('せいちょう アルバム', '{成長|せいちょう}アルバム')}</h2><a class="kbtn small sub" href="#/spring">${t2('ぜんぶ みる', 'すべて{見|み}る')}</a></div>
    <ul class="klist">${refl.map((r) => `<li><div class="ic bg-sky" style="font-size:1.5em">${esc(r.stamp || '🌱')}</div><div class="tx"><small>${fmt(r.t)}</small><b>${esc(r.learned || r.next || r.surprised || '')}</b></div></li>`).join('')}</ul>
    ${S.letter ? `<p>✉ ${t2('10ねんごへの てがみ：ほぞん ずみ', '10{年後|ねんご}への{手紙|てがみ}：{保存済|ほぞんず}み')}（${fmt(S.letter.t)}）</p>` : `<a class="kbtn small" href="#/spring/letter">✉ ${t2('10ねんごへの てがみを かく', '10{年後|ねんご}への{手紙|てがみ}を{書|か}く')}</a>`}</section>
  <section class="kcard"><h2>${t2('コインの りれき', 'コインの{履歴|りれき}')}（${t2('いま', '{今|いま}')} ${S.coins}）</h2>
    <ul class="klist">${S.coinLog.slice(0, 15).map((c) => `<li><div class="ic bg-egg">${icon('coin', { size: 34 })}</div><div class="tx"><b>${esc(c.why)}</b><small>${fmt(c.t)}</small></div><b style="color:${c.amt >= 0 ? 'var(--mint-ink)' : 'var(--peach-ink)'}">${c.amt >= 0 ? '+' : ''}${c.amt}</b></li>`).join('')}</ul></section>
  <section class="kcard cream"><p class="muted">${t2('プレビューの データは この たんまつの なかだけに ほぞん されて います。', 'プレビューのデータはこの{端末|たんまつ}の{中|なか}だけに{保存|ほぞん}されています。')}</p><button class="kbtn sub small reset">${t2('サンプルの さいしょに もどす', 'サンプルの{最初|さいしょ}に{戻|もど}す')}</button> <button class="kbtn sub small logout">${t2('ログアウト', 'ログアウト')}</button></section>`;
  el.querySelectorAll('.colors button').forEach((b) => b.onclick = () => { el.querySelectorAll('.colors button').forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); });
  el.querySelector('.savep').onclick = async () => {
    const nick = val(el, '[data-k=nick]'); if (!nick) return;
    if (!(await guard(nick, 'ニックネーム'))) return;
    S.profile.nickname = nick; S.profile.color = el.querySelector('.colors [aria-pressed=true]')?.dataset.c || S.profile.color;
    save(); toast(T('common.saved')); document.dispatchEvent(new CustomEvent('kids:update')); render(el);
  };
  el.querySelectorAll('[data-set]').forEach((b) => b.onclick = () => {
    const k = b.dataset.set; S.settings[k] = k === 'mode' ? b.dataset.v : b.dataset.v === '1';
    save(); sound('tap'); document.dispatchEvent(new CustomEvent('kids:settings')); render(el);
  });
  el.querySelector('.reset').onclick = () => { reset(); document.dispatchEvent(new CustomEvent('kids:settings')); location.hash = '#/home'; };
  el.querySelector('.logout').onclick = () => document.dispatchEvent(new CustomEvent('kids:logout'));
}
