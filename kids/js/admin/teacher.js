// 先生画面（子ども対応）：担当の子ども一覧／ふりかえり・アイデアへのコメント返信（テンプレ付き）／ステップ達成の承認／メッセージ返信
import { D } from '../data.js';
import { S, save, kidName, ideaStage, TIERS, unitById, units, unitPassed } from '../store.js';
import { detect } from '../safety.js';
import { kgiTable, kgiForm, wireKgi } from './kgi.js';
import { boot, SITE_NAV, head, esc, P, fmtFull, flagHtml } from './common.js';
import { attendInput } from './attend.js';

const tplButtons = () => `<div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${D.content.teacherTemplates.map((t, i) => `<button type="button" class="btn ghost small tpl" data-i="${i}">テンプレ${i + 1}</button>`).join('')}</div>`;
function wireTpl(el) {
  el.querySelectorAll('.tpl').forEach((b) => b.onclick = () => { const ta = b.closest('.reply').querySelector('textarea'); ta.value = D.content.teacherTemplates[+b.dataset.i]; ta.focus(); });
}
const replyBox = (id) => `<div class="reply" style="margin-top:8px">${tplButtons()}<textarea rows="2" data-for="${id}" placeholder="コメントを書く（子どもにやさしい言葉で）"></textarea><p style="margin:6px 0 0"><button class="btn small send" data-for="${id}">送る</button></p></div>`;
const STAGE = ['たね', '芽', 'つぼみ', '花'];

const ST = { submitted: ['確認待ち', 'warn'], checked: ['確認済み', 'online'], returned: ['再提出を依頼', 'offline'] };
const views = {
  kgi(el, rerender) {
    el.innerHTML = `${head('先生（子ども対応）', '成長指標の記録（12能力×5段階）', `${esc(kidName('me'))} さんの観察記録です。授業での様子・提出物・作品から、過去の本人と比べて記録します。保護者向けレポートに反映されます。`)}
    <section class="sheet"><h2>これまでの記録</h2>${kgiTable()}</section>
    ${S.settings.tier !== 'kids' ? `<section class="sheet"><h2>今回の観察を記録する</h2>${kgiForm('teacher', '講師コメント（例：自分の考えを理由とともに説明できるようになりました。次は…）')}</section>` : ''}`;
    wireKgi(el, 'teacher', rerender);
  },
  tasks(el, rerender) {
    const list = [...(S.study?.tasks || [])].sort((a, b) => (a.status === 'submitted' ? -1 : 0) - (b.status === 'submitted' ? -1 : 0) || b.t - a.t);
    const me = S.settings.tier !== 'kids' ? units() : [];
    el.innerHTML = `${head('先生（子ども対応）', '実践課題の添削（小4以上）', '学習コースの実生活ミッションと発表です。コメントを返すと、本人の画面に「講師から」として届きます。')}
    ${me.length ? `<section class="sheet"><h2>${esc(kidName('me'))} さんの習熟度（${esc(TIERS[S.settings.tier])}）</h2><p>${me.filter((u) => unitPassed(u.id)).length} / ${me.length} 単元合格</p>
      <div class="table-wrap"><table class="data"><thead><tr><th>級</th><th>単元</th><th>確認テスト最高点</th><th>受験回数</th></tr></thead><tbody>${me.map((u) => { const t = S.study.tests[u.id]; return `<tr><td>${u.kyu}級</td><td>${esc(u.title)}</td><td>${t ? Math.round(t.best * 100) + '%' : '—'}</td><td>${t ? t.tries : '—'}</td></tr>`; }).join('')}</tbody></table></div></section>` : ''}
    ${list.map((k) => { const u = unitById(k.unit); return `<section class="sheet"><h3 style="margin-top:0"><span class="tag ${ST[k.status]?.[1] || ''}">${ST[k.status]?.[0] || ''}</span> ${esc(kidName(k.kid))} ／ ${u ? `${u.kyu}級 ${esc(u.title)}（実生活ミッション）` : '発表スタジオ'} <span class="muted">${fmtFull(k.t)}</span></h3>
      ${u ? `<p class="muted">課題：${esc(u.mission.prompt)}</p>` : ''}<p style="white-space:pre-wrap">${flagHtml(k.text)}</p>
      ${(k.fb || []).map((f) => `<p class="notice" style="margin:4px 0">講師：${esc(f.text)}</p>`).join('')}
      <div class="reply" style="margin-top:8px"><textarea rows="3" data-for="${k.id}" placeholder="添削コメント（良い点 → 改善点 → 次の一歩 の順がおすすめ）"></textarea>
      <p style="margin:6px 0 0;display:flex;gap:8px;flex-wrap:wrap"><button class="btn accent small ok" data-id="${k.id}">コメントして確認済みにする</button><button class="btn ghost small re" data-id="${k.id}">再提出を依頼する</button></p></div></section>`; }).join('') || '<div class="notice">提出された課題はありません。</div>'}`;
    const done = (id, status) => {
      const k = S.study.tasks.find((x) => x.id === id); const v = el.querySelector(`textarea[data-for="${id}"]`).value.trim();
      if (!v && status === 'returned') { const ta = el.querySelector(`textarea[data-for="${id}"]`); ta.placeholder = '再提出を依頼する理由を書いてください'; ta.focus(); return; }
      if (v) { (k.fb ||= []).push({ from: 'teacher', text: v, t: Date.now() }); if (k.kid === 'me') S.unreadComments = (S.unreadComments || 0) + 1; }
      k.status = status; save(); rerender();
    };
    el.querySelectorAll('.ok').forEach((b) => b.onclick = () => done(b.dataset.id, 'checked'));
    el.querySelectorAll('.re').forEach((b) => b.onclick = () => done(b.dataset.id, 'returned'));
  },
  kids(el) {
    el.innerHTML = `${head('先生（子ども対応）', '担当の子ども', `${esc(S.classroom)} ／ ${esc(S.teacher)}。表示名はニックネームのみです。`)}
    <section class="sheet"><div class="table-wrap"><table class="data"><thead><tr><th>ニックネーム</th><th>パート</th><th>ふりかえり</th><th>アイデア</th><th>未返信の連絡</th><th>承認待ち</th></tr></thead><tbody>
    ${S.kids.map((k) => { const msgs = S.messages.filter((m) => m.kid === k.id).sort((a, b) => a.t - b.t); const last = msgs[msgs.length - 1];
      return `<tr><td><b>${esc(kidName(k.id))}</b>${k.id === 'me' ? ' <span class="tag muted">この端末の子ども</span>' : ''}</td><td>${esc(k.id === 'me' ? TIERS[S.settings.tier || 'kids'] : k.band)}</td><td>${S.reflections.filter((r) => r.kid === k.id).length}</td><td>${S.ideas.filter((r) => r.kid === k.id).length}</td>
      <td>${last && last.from === 'kid' ? '<span class="tag warn">あり</span>' : '—'}</td><td>${S.stepRequests.filter((r) => r.kid === k.id).length || '—'}</td></tr>`; }).join('')}</tbody></table></div></section>`;
  },
  comments(el, rerender) {
    const items = [...S.reflections.map((r) => ({ ...r, kind: 'ふりかえり', body: `学んだ：${r.learned || '—'}／おどろいた：${r.surprised || '—'}／次：${r.next || '—'}` })),
      ...S.ideas.map((i) => ({ ...i, kind: `アイデア（${STAGE[ideaStage(i)]}）`, body: `${i.title}：${i.who || ''} → ${i.how || ''}／${i.price || '値段未定'}／${i.to || ''}${i.notes?.length ? '／追記：' + i.notes.join('、') : ''}` }))].sort((a, b) => b.t - a.t);
    el.innerHTML = `${head('先生（子ども対応）', 'ふりかえり・アイデアへのコメント', 'コメントが届くと、子どもの画面で手紙のアイコンが光ります。')}
    ${items.map((it) => `<section class="sheet"><h3 style="margin-top:0"><span class="tag muted">${esc(it.kind)}</span> ${esc(kidName(it.kid))} <span class="muted">${fmtFull(it.t)}</span></h3><p>${flagHtml(it.body)}</p>
      ${(it.comments || []).map((c) => `<p class="notice" style="margin:4px 0">先生：${esc(c.text)}</p>`).join('')}${replyBox(it.id)}</section>`).join('')}`;
    wireTpl(el);
    el.querySelectorAll('.send').forEach((b) => b.onclick = () => {
      const id = b.dataset.for; const v = el.querySelector(`textarea[data-for="${id}"]`).value.trim(); if (!v) return;
      const t = S.reflections.find((x) => x.id === id) || S.ideas.find((x) => x.id === id);
      t.comments = t.comments || []; t.comments.push({ from: 'teacher', text: v, t: Date.now() });
      if (t.kid === 'me') S.unreadComments = (S.unreadComments || 0) + 1;
      save(); rerender();
    });
  },
  steps(el, rerender) {
    const reqs = [...S.stepRequests].sort((a, b) => b.t - a.t);
    el.innerHTML = `${head('先生（子ども対応）', '12ステップ 達成の承認', '子どもが「できた！」と記録したものです。承認すると星が1つ増えます（最大3つ）。')}
    ${reqs.map((r) => { const s = D.steps.steps.find((x) => x.id === r.step); return `<section class="sheet"><h3 style="margin-top:0">${esc(kidName(r.kid))} ／ STEP${D.steps.steps.indexOf(s) + 1} ${esc(P(s.name))}（${esc(P(s.easy))}）</h3>
      <p>${flagHtml(r.text)}</p><p class="muted">${fmtFull(r.t)}</p><div class="reply">${tplButtons()}<textarea rows="2" data-for="${r.id}" placeholder="ひとことコメント（任意）"></textarea>
      <p style="margin:6px 0 0;display:flex;gap:8px"><button class="btn accent small ok" data-id="${r.id}">承認して星をつける</button><button class="btn ghost small later" data-id="${r.id}">もう少し見守る</button></p></div></section>`; }).join('') || '<div class="notice">承認待ちはありません。</div>'}`;
    wireTpl(el);
    const finish = (id, ok) => {
      const r = S.stepRequests.find((x) => x.id === id); const c = el.querySelector(`textarea[data-for="${id}"]`).value.trim();
      if (r.kid === 'me') {
        const st = S.steps[r.step] = S.steps[r.step] || { stars: 0, records: [], comment: '' };
        if (ok) { st.stars = Math.min(3, (st.stars || 0) + 1); st.records.unshift({ t: r.t, text: r.text }); }
        if (c) { st.comment = c; S.unreadComments = (S.unreadComments || 0) + 1; }
      }
      S.admin.stepApproved.push({ ...r, ok, comment: c, at: Date.now() });
      S.stepRequests = S.stepRequests.filter((x) => x.id !== id); save(); rerender();
    };
    el.querySelectorAll('.ok').forEach((b) => b.onclick = () => finish(b.dataset.id, true));
    el.querySelectorAll('.later').forEach((b) => b.onclick = () => finish(b.dataset.id, false));
  },
  messages(el, rerender) {
    el.innerHTML = `${head('先生（子ども対応）', 'せんせいポスト（子どもとの連絡）', '連絡は「子ども⇄担当の先生」のみです。気になる内容は本部と共有し、保護者と連携してください。')}
    ${S.kids.map((k) => { const ms = S.messages.filter((m) => m.kid === k.id).sort((a, b) => a.t - b.t); if (!ms.length) return '';
      return `<section class="sheet"><h2>${esc(kidName(k.id))}</h2><ul class="rows">${ms.map((m) => `<li><span class="when">${fmtFull(m.t)}</span><span class="title">${m.from === 'teacher' ? '<span class="tag online">先生</span>' : '<span class="tag offline">子ども</span>'}${flagHtml(m.text)}</span><span></span></li>`).join('')}</ul>${replyBox('k:' + k.id)}</section>`; }).join('')}`;
    wireTpl(el);
    el.querySelectorAll('.send').forEach((b) => b.onclick = () => {
      const kid = b.dataset.for.slice(2); const v = el.querySelector(`textarea[data-for="${b.dataset.for}"]`).value.trim(); if (!v) return;
      if (!detect(v).ok && !confirm('個人情報やNGワードの可能性がある言葉が含まれています。このまま送りますか？')) return;
      S.messages.push({ id: 'ms' + Date.now(), kid, tier: kid === 'me' ? S.settings.tier : undefined, from: 'teacher', t: Date.now(), text: v, read: false }); save(); rerender();
    });
  },
};

views.attend = attendInput;

boot({
  id: 'teacher', label: '先生（子ども対応）', who: () => S.teacher,
  nav: [{ ...SITE_NAV.room, items: SITE_NAV.room.items.filter(([h]) => h !== 'teacher.html') }, { label: '子どもの対応（先生）', items: [['kids', '担当の子ども'], ['attend', '受講状況の入力'], ['tasks', '実生活ミッション・発表の添削（小4以上）'], ['kgi', '成長指標の記録（12能力）'], ['comments', 'コメント返信'], ['steps', 'ステップ達成の承認（年長〜小3）'], ['messages', 'せんせいポスト']] }, SITE_NAV.learn, SITE_NAV.link],
  views,
});
