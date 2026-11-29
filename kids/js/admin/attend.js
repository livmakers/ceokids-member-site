// 受講状況：教室（先生の画面）が受講回数を入力し、本部が子どもごとに一元管理する。
// 総回数はコースごとに本部が設定する（members.js の lessons）。
import { members, roomNames, unitOf, progressOf, addAttend, removeAttend, GRADES, gradeNow, ymd, DEFAULT_ROOM } from '../members.js';
import { head, esc } from './common.js';

export const roomsOf = () => roomNames();
export const progBar = (rate) => `<div class="pbar" title="${Math.round(rate * 100)}%"><i style="width:${Math.round(rate * 100)}%"></i><span>${Math.round(rate * 100)}%</span></div>`;

let room = ''; let msg = '';
// 先生（教室）の画面：受講状況の入力
export function attendInput(el, rerender) {
  const rooms = roomsOf(); if (!rooms.includes(room)) room = rooms.includes(DEFAULT_ROOM) ? DEFAULT_ROOM : rooms[0] || '';
  const M = members(); const kids = M.list.filter((m) => m.room === room).sort((a, b) => a.no.localeCompare(b.no));
  const hist = (M.attend || []).filter((a) => a.room === room).sort((a, b) => b.t - a.t).slice(0, 12);
  const nm = (id) => M.list.find((m) => m.id === id)?.name || '（削除済み）';
  el.innerHTML = `${head('子どもの対応（先生）', '受講状況の入力', 'レッスンが終わったら、出席した子どもの回数を記録します（まとめて入力も可）。入力した回数は本部に集まり、コースごとの総回数に対して「何回終わったか」を本部が一元管理します。')}
  ${msg ? `<div class="notice">${msg}</div>` : ''}
  <p class="muted">この教室で対応できるコース（本部に登録済み）：${(M.rooms?.[room] || []).map((c) => `<span class="tag muted">${esc(c)}</span>`).join(' ') || 'なし'}</p>
  <section class="sheet"><h2>回数を記録する</h2><form class="att">
    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin-bottom:12px">
      <div class="field" style="margin:0"><label>教室</label><select name="room">${rooms.map((r) => `<option ${r === room ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select></div>
      <div class="field" style="margin:0"><label>受講日</label><input type="date" name="date" value="${ymd()}" max="${ymd()}" required></div>
      <div class="field" style="margin:0;flex:1;min-width:200px"><label>メモ（任意）</label><input type="text" name="memo" maxlength="40" placeholder="例：第12回 価格の決め方"></div></div>
    <p style="margin:0 0 8px"><button type="button" class="btn ghost small all1">全員を1回にする</button> <button type="button" class="btn ghost small all0">全員を0回にする</button></p>
    <div class="table-wrap"><table class="data members"><thead><tr><th>名前</th><th>今回の回数</th><th>受講済み / 総回数</th><th>進み具合</th><th>学年</th><th>受講コース</th></tr></thead><tbody>
    ${kids.map((m) => { const p = progressOf(m); return `<tr><td><b>${esc(m.name)}</b><br><small class="muted">${esc(m.no)}</small></td><td><input type="number" name="n_${m.id}" min="0" max="10" value="0" style="width:70px" aria-label="${esc(m.name)}さんの今回の回数"> ${unitOf(m.course)}</td>
      <td>${p.done} / ${p.total}${p.unit}（残り${p.left}${p.unit}）</td><td>${progBar(p.rate)}</td><td>${GRADES[gradeNow(m)]}</td><td>${esc(m.course)}</td></tr>`; }).join('') || '<tr><td colspan="6">この教室の会員はまだいません。</td></tr>'}
    </tbody></table></div>
    <p class="err" role="alert" style="color:#c23a2b;margin:8px 0 0"></p>
    <p style="margin:12px 0 0"><button class="btn accent">記録する</button></p></form></section>
  <section class="sheet"><h2>この教室の入力履歴</h2><div class="table-wrap"><table class="data"><thead><tr><th>受講日</th><th>会員</th><th>回数</th><th>メモ</th><th></th></tr></thead><tbody>
    ${hist.map((a) => `<tr><td>${esc(a.date.replace(/-/g, '/'))}</td><td>${esc(nm(a.mid))}</td><td>${a.n}${unitOf(M.list.find((m) => m.id === a.mid)?.course)}</td><td>${esc(a.memo || '')}</td><td><button class="btn ghost small" data-undo="${a.id}">取り消す</button></td></tr>`).join('') || '<tr><td colspan="5">まだ入力はありません。</td></tr>'}
    </tbody></table></div><p class="muted">まちがえて入力したときは「取り消す」で消せます（本部の集計からも消えます）。</p></section>`;
  msg = '';
  const f = el.querySelector('.att');
  f.room.onchange = () => { room = f.room.value; rerender(); };
  const setAll = (v) => kids.forEach((m) => { f['n_' + m.id].value = v; });
  el.querySelector('.all1').onclick = () => setAll(1); el.querySelector('.all0').onclick = () => setAll(0);
  f.onsubmit = (e) => {
    e.preventDefault();
    const rows = kids.map((m) => ({ mid: m.id, n: Math.max(0, Math.min(10, Math.floor(+f['n_' + m.id].value || 0))) })).filter((r) => r.n > 0);
    if (!rows.length) { f.querySelector('.err').textContent = '回数が1以上の子どもがいません。出席した子どもの回数を入れてください。'; return; }
    addAttend(rows.map((r) => ({ ...r, date: f.date.value, room, memo: f.memo.value.trim() })));
    msg = `<b>記録しました。</b>${rows.length}人・合計${rows.reduce((s, r) => s + r.n, 0)}回（${esc(f.date.value.replace(/-/g, '/'))}）。本部の「受講状況（一元管理）」に反映されました。`;
    rerender();
  };
  el.querySelectorAll('[data-undo]').forEach((b) => b.onclick = () => { removeAttend(b.dataset.undo); msg = '入力を取り消しました。'; rerender(); });
}
