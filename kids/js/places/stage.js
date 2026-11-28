// 9. 発表ステージ：台本づくり（はじめ／お客さまのこまりごと／解決／ねだん／ひとこと）・動画の提出枠・公開作品（定型スタンプのみ）
import { D } from '../data.js';
import { S, T, save, kidName } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2, p2 } from '../ui.js';
import { guard, toast, sound } from '../fx.js';
import { esc, fmt } from '../util.js';
import { statusLabel } from './field.js';

const PARTS = [
  { k: 'hajime', e: 'はじめ', s: 'はじめ', ph: 'こんにちは！ ぼくの かいしゃは…' },
  { k: 'komari', e: 'おきゃくさまの こまりごと', s: 'お{客|きゃく}さまの{困|こま}りごと', ph: 'こんな ことで こまって いませんか？' },
  { k: 'kaiketsu', e: 'かいけつ', s: '{解決|かいけつ}', ph: 'そこで、〇〇を つくりました' },
  { k: 'nedan', e: 'ねだん', s: '{値段|ねだん}', ph: 'ねだんは 〇〇えんです。りゆうは…' },
  { k: 'hitokoto', e: 'ひとこと', s: 'ひとこと', ph: 'ぜひ つかって ください！' },
];

export function render(el) {
  const sc = S.script || {};
  const mineW = S.works.filter((w) => w.kid === 'me' && w.type === 'stage');
  const pub = S.works.filter((w) => w.status === 'published');
  S.myStamps = S.myStamps || {};
  el.innerHTML = `${phead('stage')}
  ${talk('cheer', t2('はっぴょうは 5つの じゅんばんで つくると つたわりやすいよ！', '{発表|はっぴょう}は5つの{順番|じゅんばん}で{作|つく}ると{伝|つた}わりやすいよ！'), true)}
  <section class="kcard egg"><h2>${t2('だいほん', '{台本|だいほん}')}</h2>
    <label class="field"><span>${t2('はっぴょうの タイトル', '{発表|はっぴょう}のタイトル')}</span><input class="kin" data-k="title" maxlength="30" value="${esc(sc.title || '')}"></label>
    ${PARTS.map((p, n) => `<label class="field"><span>${n + 1}. ${T(p)}</span><textarea class="kin" data-k="${p.k}" maxlength="140" style="min-height:64px" placeholder="${p2(p.ph, p.ph)}">${esc(sc[p.k] || '')}</textarea></label>`).join('')}
    <button class="kbtn wide save">${t2('だいほんを ほぞん', '{台本|だいほん}を{保存|ほぞん}')}</button></section>
  <section class="kcard"><h2>${t2('どうがの ていしゅつ', '{動画|どうが}の{提出|ていしゅつ}')}</h2>
    <div style="border:3px dashed var(--line);border-radius:18px;padding:22px;text-align:center;color:var(--ink-3)">${icon('stage', { size: 56 })}<br>${t2('ここに はっぴょうの どうがを いれます', 'ここに{発表|はっぴょう}の{動画|どうが}を{入|い}れます')}<br><small>${t2('（プレビューでは どうがは おくれません）', '（プレビューでは{動画|どうが}は{送|おく}れません）')}</small></div><p></p>
    <button class="kbtn sub wide submit" ${S.script ? '' : 'disabled'}>${t2('だいほんを ていしゅつ（こうかいの おねがい）', '{台本|だいほん}を{提出|ていしゅつ}（{公開|こうかい}のお{願|ねが}い）')}</button>
    <p class="muted">${t2('おうちの ひとの OK → ほんぶの かくにん → こうかい の じゅんばんだよ。', 'おうちの{人|ひと}のOK→{本部|ほんぶ}の{確認|かくにん}→{公開|こうかい}の{順番|じゅんばん}です。')}</p>
    ${mineW.map((w) => `<p><b>${esc(w.title)}</b> <span class="tag egg">${statusLabel(w.status)}</span></p>`).join('')}</section>
  <section class="kcard sky"><h2>${t2('こうかい された はっぴょう', '{公開|こうかい}された{発表|はっぴょう}')}</h2>
    <p class="muted">${t2('おうえんは スタンプだけ。1つの はっぴょうに 1かい おせるよ。', '{応援|おうえん}はスタンプだけ。1つの{発表|はっぴょう}に1{回|かい}{押|お}せるよ。')}</p>
    ${pub.map((w) => `<div class="kcard" style="box-shadow:var(--shadow-s)"><b>${esc(w.title)}</b><br><small class="muted">${esc(kidName(w.kid))} ・ ${fmt(w.t)}</small><p style="font-size:.9em">${esc(w.body)}</p>
      <div class="row">${D.content.stamps.map((s) => `<button class="pill" data-w="${w.id}" data-s="${s.id}" aria-pressed="${S.myStamps[w.id] === s.id}" ${S.myStamps[w.id] ? 'disabled' : ''}>${s.emoji} ${esc(s.label)} <b>${w.stamps[s.id] || 0}</b></button>`).join('')}</div></div>`).join('') || `<p class="muted">${t2('まだ ないよ', 'まだないよ')}</p>`}</section>`;
  const read = () => Object.fromEntries([...el.querySelectorAll('[data-k]')].map((i) => [i.dataset.k, i.value.trim()]));
  el.querySelector('.save').onclick = async () => {
    const d = read(); if (!Object.values(d).some(Boolean)) return;
    if (!(await guard(Object.values(d), '発表ステージ'))) return;
    const first = !S.script; S.script = { ...d, t: Date.now() }; save();
    await reward(first ? 20 : 0, 'はっぴょうの だいほん');
    toast(T('common.saved')); render(el);
  };
  el.querySelector('.submit').onclick = async () => {
    const d = S.script;
    S.works.push({ id: 'w' + Date.now(), kid: 'me', type: 'stage', title: d.title || p2('はっぴょう', '発表'), body: PARTS.map((p) => d[p.k] ? `${p.e}：${d[p.k]}` : '').filter(Boolean).join('／'), status: 'pending_parent', parentOk: false, t: Date.now(), stamps: { sugoi: 0, yaritai: 0, arigato: 0 } });
    save(); sound('ok'); toast(t2('ていしゅつ したよ！', '{提出|ていしゅつ}したよ！'));
    await reward(15, 'はっぴょうを ていしゅつ'); render(el);
  };
  el.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => {
    const w = S.works.find((x) => x.id === b.dataset.w); if (S.myStamps[w.id]) return;
    w.stamps[b.dataset.s] = (w.stamps[b.dataset.s] || 0) + 1; S.myStamps[w.id] = b.dataset.s; save(); sound('ok'); render(el);
  });
}
