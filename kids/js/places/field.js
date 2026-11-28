// 3. アイデアのたね畑：だれのこまりごと？→どう助ける？→いくらで？→だれに？
import { S, T, save, mine, ideaStage, ideaPoints } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2, p2, back, val } from '../ui.js';
import { guard, cheer, sound, confetti, toast } from '../fx.js';
import { esc, fmt } from '../util.js';

const STAGE = [
  { ic: 'seed', e: 'たね', s: 'たね' }, { ic: 'sprout', e: 'め', s: '{芽|め}' }, { ic: 'bud', e: 'つぼみ', s: 'つぼみ' }, { ic: 'flower', e: 'はな', s: '{花|はな}' },
];
const Q = [
  { k: 'who', e: 'だれの こまりごと？', s: 'だれの{困|こま}りごと？', ph: 'れい：あめの ひに かさを わすれる こども' },
  { k: 'how', e: 'どう たすける？', s: 'どう{助|たす}ける？', ph: 'れい：かさを かしだす はこを おく' },
  { k: 'price', e: 'いくらで？', s: 'いくらで？', ph: 'れい：1かい 50えん' },
  { k: 'to', e: 'だれに うる？', s: 'だれに{売|う}る？', ph: 'れい：えきを つかう ひと' },
];

export function render(el, sub) {
  if (sub === 'new') return form(el);
  if (sub) return detail(el, sub);
  const ideas = mine(S.ideas);
  el.innerHTML = `${phead('field')}
  ${talk('happy', t2('アイデアを うえて、みずを やろう。せんせいの コメントでも そだつよ！', 'アイデアを{植|う}えて、{水|みず}をやろう。{先生|せんせい}のコメントでも{育|そだ}つよ！'))}
  <a class="kbtn wide" href="#/field/new">${icon('seed', { size: 30 })} ${t2('あたらしい たねを うえる', '{新|あたら}しいたねを{植|う}える')}</a><p></p>
  <div class="bed kcard" style="background:linear-gradient(#e8f7dc,#d8efc4)"><div class="grid2">
  ${ideas.map((i) => { const s = ideaStage(i); return `<a href="#/field/${i.id}" class="kcard center" style="margin:0;text-decoration:none;color:inherit;box-shadow:var(--shadow-s)">
    <div class="${s === 3 ? 'float' : 'sway'}" style="display:inline-block">${icon(STAGE[s].ic, { size: 76 })}</div>
    <b style="display:block">${esc(i.title || i.how || '（なまえ なし）')}</b><span class="tag ${s === 3 ? 'peach' : 'mint'}">${T(STAGE[s])}</span></a>`; }).join('') || `<p class="muted">${t2('まだ たねが ないよ', 'まだたねがないよ')}</p>`}
  </div></div>
  <section class="kcard cream"><b>${t2('そだちかた', '{育|そだ}ち{方|かた}')}</b><p class="muted" style="margin:0">${t2('4つの しつもんを ぜんぶ かく・ついきする・せんせいの コメント で そだつよ。', '4つの{質問|しつもん}をすべて{書|か}く／{追記|ついき}する／{先生|せんせい}のコメント、で{育|そだ}つよ。')}</p></section>`;
}

function form(el) {
  let pre = {}; try { pre = JSON.parse(sessionStorage.getItem('kids.prefill') || '{}'); sessionStorage.removeItem('kids.prefill'); } catch {}
  el.innerHTML = `${back('#/field', t2('はたけに もどる', '{畑|はたけ}に{戻|もど}る'))}<h1>${t2('たねを うえる', 'たねを{植|う}える')}</h1>
  <div class="kcard"><label class="field"><span>${t2('アイデアの なまえ', 'アイデアの{名前|なまえ}')}</span><input class="kin" data-k="title" maxlength="30"></label>
  ${Q.map((q, n) => `<label class="field"><span>${n + 1}. ${T(q)}</span><textarea class="kin" data-k="${q.k}" maxlength="120" placeholder="${p2(q.ph, q.ph)}" style="min-height:70px">${esc(pre[q.k] || '')}</textarea></label>`).join('')}
  <p class="muted">${t2('ぜんぶ かかなくても うえられるよ。あとから ついき できるよ。', 'すべて{書|か}かなくても{植|う}えられるよ。{後|あと}から{追記|ついき}できるよ。')}</p>
  <button class="kbtn wide go">${t2('うえる！', '{植|う}える！')}</button></div>`;
  el.querySelector('.go').onclick = async () => {
    const d = Object.fromEntries([...el.querySelectorAll('[data-k]')].map((i) => [i.dataset.k, i.value.trim()]));
    if (!d.who && !d.how) { toast(t2('1ばんか 2ばんを かいてね', '1か2を{書|か}いてね')); return; }
    if (!(await guard(Object.values(d), 'アイデアのたね畑'))) return;
    const idea = { id: 'id' + Date.now(), kid: 'me', t: Date.now(), ...d, title: d.title || d.how.slice(0, 16) || d.who.slice(0, 16), notes: [], comments: [] };
    S.ideas.push(idea); save(); confetti(); sound('ok');
    await reward(15, 'アイデアの たねを うえた');
    location.hash = '#/field/' + idea.id;
  };
}

function detail(el, id) {
  const i = S.ideas.find((x) => x.id === id && x.kid === 'me'); if (!i) { location.hash = '#/field'; return; }
  const s = ideaStage(i); const sent = S.works.find((w) => w.src === i.id);
  el.innerHTML = `${back('#/field', t2('はたけに もどる', '{畑|はたけ}に{戻|もど}る'))}
  <section class="kcard mint center"><div class="plant ${s === 3 ? 'float' : 'sway'}" style="display:inline-block">${icon(STAGE[s].ic, { size: 120 })}</div>
    <h1>${esc(i.title)}</h1><span class="tag ${s === 3 ? 'peach' : 'mint'}">${T(STAGE[s])}</span>
    <div style="height:12px;background:#fff;border-radius:99px;margin:10px auto;max-width:260px"><div style="height:100%;width:${Math.min(ideaPoints(i), 4) / 4 * 100}%;background:var(--mint-ink);border-radius:99px"></div></div></section>
  <section class="kcard">${Q.map((q, n) => `<p><b>${n + 1}. ${T(q)}</b><br>${i[q.k] ? esc(i[q.k]) : `<span class="muted">${t2('まだ かいていないよ', 'まだ{書|か}いていないよ')}</span>`}</p>`).join('')}
    ${i.notes.length ? `<p><b>${t2('ついき', '{追記|ついき}')}</b></p><ul>${i.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</section>
  ${i.comments.map((c) => `<section class="kcard sky">${talk('happy', `${esc(c.text)}<br><small class="muted">— ${esc(S.teacher)}</small>`, true)}</section>`).join('')}
  <section class="kcard egg"><h2>💧 ${t2('みずを やる（ついき する）', '{水|みず}をやる（{追記|ついき}する）')}</h2>
    ${Q.filter((q) => !i[q.k]).length ? `<label class="field"><span>${t2('どこに かく？', 'どこに{書|か}く？')}</span><select class="kin" data-k="where"><option value="note">${t2('ついきメモ', '{追記|ついき}メモ')}</option>${Q.filter((q) => !i[q.k]).map((q) => `<option value="${q.k}">${T(q).replace(/<rt>.*?<\/rt>|<[^>]+>/g, '')}</option>`).join('')}</select></label>` : ''}
    <textarea class="kin" maxlength="120" placeholder="${p2('きづいた こと・よくする アイデア', '{気|き}づいたこと・よくするアイデア')}"></textarea><p></p>
    <button class="kbtn mint wide water">💧 ${t2('みずを やる', '{水|みず}をやる')}</button></section>
  <section class="kcard"><h2>${t2('みんなに みせたい？', 'みんなに{見|み}せたい？')}</h2>
    <p class="muted">${t2('おうちの ひとの OKと、ほんぶの かくにんの あとに こうかいされるよ。こうかいご は スタンプだけ もらえるよ。', 'おうちの{人|ひと}のOKと、{本部|ほんぶ}の{確認|かくにん}の{後|あと}に{公開|こうかい}されます。{公開後|こうかいご}はスタンプだけもらえます。')}</p>
    ${sent ? `<span class="tag egg">${statusLabel(sent.status)}</span>` : `<button class="kbtn sub wide pub">${t2('こうかいを おねがいする', '{公開|こうかい}をお{願|ねが}いする')}</button>`}</section>
  <div class="finish"></div>`;
  el.querySelector('.water').onclick = async () => {
    const v = val(el, 'textarea'); if (!v) { toast(t2('なにか かいてから みずを やろう', '{何|なに}か{書|か}いてから{水|みず}をやろう')); return; }
    if (!(await guard(v, 'アイデアのたね畑'))) return;
    const w = el.querySelector('[data-k=where]')?.value || 'note';
    const before = ideaStage(i);
    if (w === 'note') i.notes.push(v); else i[w] = v;
    save(); sound('ok');
    await reward(5, 'アイデアに みずを やった');
    detail(el, id);
    const after = ideaStage(i);
    if (after > before) { confetti(); el.querySelector('.finish').innerHTML = talk('surprise', t2(`わあ！ ${STAGE[after].e} に なったよ！`, `わあ！${STAGE[after].s}になったよ！`)); }
    else el.querySelector('.finish').innerHTML = talk('happy', cheer(), true);
  };
  el.querySelector('.pub')?.addEventListener('click', async () => {
    S.works.push({ id: 'w' + Date.now(), src: i.id, kid: 'me', type: 'idea', title: i.title, body: Q.map((q) => i[q.k]).filter(Boolean).join('／'), status: 'pending_parent', parentOk: false, t: Date.now(), stamps: { sugoi: 0, yaritai: 0, arigato: 0 } });
    save(); toast(t2('おねがい したよ！', 'お{願|ねが}いしたよ！')); detail(el, id);
  });
}

export function statusLabel(st) {
  return { pending_parent: t2('おうちの ひとの かくにん まち', 'おうちの{人|ひと}の{確認|かくにん}{待|ま}ち'), pending_hq: t2('ほんぶの かくにん まち', '{本部|ほんぶ}の{確認|かくにん}{待|ま}ち'), published: t2('こうかい ちゅう', '{公開中|こうかいちゅう}'), returned: t2('もういちど みなおそう', 'もう{一度|いちど}{見直|みなお}そう') }[st] || st;
}
