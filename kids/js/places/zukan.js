// 8. しっぱい図鑑：しっぱい談と学びをコレクション（「失敗は、成長のための最高の教材です。」）
import { D } from '../data.js';
import { S, T, save, forTier } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2, val } from '../ui.js';
import { guard, modal, sound } from '../fx.js';
import { esc, rb, fmt } from '../util.js';

export function render(el) {
  const F = D.content.failures.filter(forTier); const seen = S.zukanSeen;
  el.innerHTML = `${phead('zukan')}
  <section class="kcard peach center"><p style="font-family:var(--hand);font-size:1.25em;margin:0">${t2('「しっぱいは、せいちょうの ための さいこうの きょうざいです。」', '「{失敗|しっぱい}は、{成長|せいちょう}のための{最高|さいこう}の{教材|きょうざい}です。」')}</p></section>
  ${talk('normal', t2(`カードを ひらくと ずかんに のるよ（${seen.length}/${F.length}）`, `カードを{開|ひら}くと{図鑑|ずかん}に{載|の}るよ（${seen.length}/${F.length}）`), true)}
  <div class="grid2">${F.map((f, n) => `<button class="kcard ${seen.includes(f.id) ? 'cream' : ''} center card-f" data-id="${f.id}" style="margin:0;border:0;cursor:pointer;font:inherit">
    <small class="muted">No.${String(n + 1).padStart(2, '0')}</small><div>${icon(f.icon, { size: 56 })}</div><b>${seen.includes(f.id) ? T(f.title) : '？？？'}</b></button>`).join('')}</div><p></p>
  <section class="kcard"><h2>${t2('じぶんの しっぱい ずかん', '{自分|じぶん}のしっぱい{図鑑|ずかん}')}</h2>
    <p class="muted">${t2('ここに かいた ことは じぶんと せんせいだけが みられるよ', 'ここに{書|か}いたことは{自分|じぶん}と{先生|せんせい}だけが{見|み}られるよ')}</p>
    <label class="field"><span>${t2('どんな しっぱい？', 'どんな{失敗|しっぱい}？')}</span><input class="kin" data-k="story" maxlength="80"></label>
    <label class="field"><span>${t2('そこから まなんだ こと', 'そこから{学|まな}んだこと')}</span><input class="kin" data-k="learn" maxlength="80"></label>
    <button class="kbtn wide go">${t2('ずかんに のせる', '{図鑑|ずかん}に{載|の}せる')}</button>
    <ul class="klist">${S.failuresMine.map((f) => `<li><div class="ic bg-peach">${icon('book', { size: 40 })}</div><div class="tx"><b>${esc(f.story)}</b><small>→ ${esc(f.learn)}・${fmt(f.t)}</small></div></li>`).join('')}</ul></section><div class="finish"></div>`;
  el.querySelectorAll('.card-f').forEach((b) => b.onclick = async () => {
    const f = F.find((x) => x.id === b.dataset.id);
    if (!S.zukanSeen.includes(f.id)) { S.zukanSeen.push(f.id); save(); sound('ok'); }
    await modal(`<div class="center">${icon(f.icon, { size: 80 })}<h2>${T(f.title)}</h2></div><p><b>${t2('しっぱい', '{失敗|しっぱい}')}：</b>${T(f.story)}</p><p class="kcard mint" style="box-shadow:none"><b>${t2('まなび', '{学|まな}び')}：</b>${T(f.learn)}</p><p class="muted">${t2('かくうの サンプルです', '{架空|かくう}のサンプルです')}</p><button class="kbtn wide" data-close="1">${T('common.close')}</button>`);
    render(el);
  });
  el.querySelector('.go').onclick = async () => {
    const story = val(el, '[data-k=story]'), learn = val(el, '[data-k=learn]'); if (!story) return;
    if (!(await guard([story, learn], 'しっぱい図鑑'))) return;
    S.failuresMine.unshift({ story, learn, t: Date.now() }); save();
    await reward(15, 'しっぱい ずかんに のせた');
    render(el);
    el.querySelector('.finish').innerHTML = talk('cheer', t2('しっぱいを かけるのは つよい しょうこ！', '{失敗|しっぱい}を{書|か}けるのは{強|つよ}い{証拠|しょうこ}！'));
  };
}
