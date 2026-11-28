// 11. せんせいポスト：担当の先生への質問・相談だけ（子ども同士のやり取りはありません）。送る前に安全チェック。
import { S, T, save, mine } from '../store.js';
import { icon } from '../art.js';
import { phead, talk, reward, t2, p2, me, val } from '../ui.js';
import { guard, sound } from '../fx.js';
import { esc, fmt } from '../util.js';

export function render(el) {
  const msgs = S.messages.filter((m) => m.kid === 'me').sort((a, b) => a.t - b.t);
  const comments = [...mine(S.ideas).flatMap((i) => i.comments.map((c) => ({ ...c, where: i.title }))), ...mine(S.reflections).flatMap((r) => (r.comments || []).map((c) => ({ ...c, where: p2('ふりかえり', 'ふりかえり') })))].slice(-4);
  el.innerHTML = `${phead('post')}
  <section class="kcard egg"><p style="margin:0">${t2(`ここは **${S.teacher}** と きみ だけの ポストだよ。こまった ことや しつもんを おくってね。`, `ここは**${S.teacher}**ときみだけのポストです。{困|こま}ったことや{質問|しつもん}を{送|おく}ってね。`)}</p></section>
  <section class="kcard" aria-live="polite"><div class="chat">${msgs.map((m) => m.from === 'teacher'
    ? `<div class="talk small" style="margin:0 0 12px"><div class="m" style="width:52px">${icon('letter', { size: 48 })}</div><div class="bub" style="font-weight:500">${esc(m.text)}<br><small class="muted">${esc(S.teacher)}・${fmt(m.t)}${m.read ? '' : ` <span class="tag orange">NEW</span>`}</small></div></div>`
    : `<div style="display:flex;justify-content:flex-end;margin:0 0 12px"><div style="background:var(--mint);border-radius:20px 20px 6px 20px;padding:10px 14px;max-width:80%">${esc(m.text)}<br><small class="muted">${t2('きみ', 'きみ')}・${fmt(m.t)}</small></div></div>`).join('') || `<p class="muted">${t2('まだ やりとりは ないよ', 'まだやり{取|と}りはないよ')}</p>`}</div>
    <label class="field"><span>${t2('せんせいに おくる', '{先生|せんせい}に{送|おく}る')}</span><textarea class="kin" maxlength="200" placeholder="${p2('しつもん・そうだんを かいてね', '質問・相談を書いてね')}"></textarea></label>
    <button class="kbtn wide go">✉ ${t2('おくる', '{送|おく}る')}</button>
    <p class="muted">${t2('でんわばんごう・じゅうしょ・がっこうの なまえ・LINEや SNSの ことは かかないでね。', '{電話番号|でんわばんごう}・{住所|じゅうしょ}・{学校名|がっこうめい}・LINEやSNSのことは{書|か}かないでね。')}</p></section>
  ${comments.length ? `<section class="kcard sky"><h2>${t2('せんせいからの コメント', '{先生|せんせい}からのコメント')}</h2>${comments.map((c) => `<p>✉ <b>${esc(c.where)}</b>：${esc(c.text)}</p>`).join('')}</section>` : ''}`;
  let changed = false;
  msgs.forEach((m) => { if (m.from === 'teacher' && !m.read) { m.read = true; changed = true; } });
  if (S.unreadComments) { S.unreadComments = 0; changed = true; }
  if (changed) { save(); document.dispatchEvent(new CustomEvent('kids:update')); }
  el.querySelector('.go').onclick = async () => {
    const v = val(el, 'textarea'); if (!v) return;
    if (!(await guard(v, 'せんせいポスト'))) return;
    S.messages.push({ id: 'ms' + Date.now(), kid: 'me', from: 'kid', t: Date.now(), text: v }); save(); sound('ok');
    await reward(5, 'せんせいに しつもん');
    render(el);
    // プレビュー用：返信が来たように見えるサンプル（本番では先生が先生画面から返信します）
    setTimeout(() => {
      S.messages.push({ id: 'ms' + Date.now(), kid: 'me', from: 'teacher', t: Date.now(), text: 'メッセージ ありがとう！ よく かんがえたね。つぎの じゅぎょうで いっしょに かんがえよう。（サンプルの じどう へんじ）', read: false, auto: true });
      save(); sound('ok'); document.dispatchEvent(new CustomEvent('kids:update'));
      if (location.hash === '#/post') render(el);
    }, 2500);
  };
}
