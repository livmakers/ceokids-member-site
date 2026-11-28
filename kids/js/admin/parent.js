// 保護者画面（簡易）：成長レポート／公開の確認／先生とのやり取りの閲覧／声かけヒント
import { D } from '../data.js';
import { S, save, mine, totalStars, isStudy, units, unitPassed, COURSE, TIERS, currentKyu, medalOf } from '../store.js';
import { boot, head, esc, P, fmtFull, statusTag, typeLabel } from './common.js';
import { kgiTable, kgiForm, wireKgi } from './kgi.js';

const monthStart = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); };

const views = {
  kgi(el, rerender) {
    el.innerHTML = `${head('保護者の画面', `${esc(S.profile.nickname)} さんの成長指標（12能力）`, '本人・講師・保護者の観察を合わせて、過去のお子さまとの比較で成長を確かめます。他のお子さまとの比較や順位づけはしません。')}
    <section class="sheet"><h2>12能力の変化</h2>${kgiTable()}</section>
    ${S.settings.tier !== 'kids' ? `<section class="sheet"><h2>ご家庭での様子を記録する</h2><p class="muted">ご家庭で見られた様子に一番近い段階を選んでください（分からない項目は空欄で大丈夫です）。</p>${kgiForm('parent', 'ご家庭での様子（任意）')}</section>` : ''}`;
    wireKgi(el, 'parent', rerender);
  },
  report(el) {
    const ms = monthStart();
    const cnt = (arr) => arr.filter((x) => x.t >= ms).length;
    const refl = mine(S.reflections).sort((a, b) => b.t - a.t);
    const lastComment = [...S.messages.filter((m) => m.kid === 'me' && m.from === 'teacher')].sort((a, b) => b.t - a.t)[0];
    el.innerHTML = `${head('保護者の画面', `${S.profile.nickname} さんの 今月の成長レポート`, `${new Date().getMonth() + 1}月のようすです（サンプルデータ）。他のお子さまとの比較は表示しません。`)}
    ${isStudy() ? `<section class="sheet"><h2>学習の習熟度（${esc(COURSE[S.settings.tier])}・${esc(TIERS[S.settings.tier])}）</h2><p>${units().filter((u) => unitPassed(u.id)).length} / ${units().length} 単元に合格${currentKyu() ? `・現在 ${esc(P(medalOf().name))} ${currentKyu()}級` : ''}。確認テストは80%以上で合格です。</p>
      <div class="table-wrap"><table class="data"><thead><tr><th>級</th><th>単元</th><th>確認テスト</th><th>実践課題</th></tr></thead><tbody>${units().map((u) => { const t = S.study.tests[u.id]; const k = S.study.tasks.filter((x) => x.kid === 'me' && x.unit === u.id); return `<tr><td>${u.kyu}級</td><td>${esc(u.title)}</td><td>${t ? Math.round(t.best * 100) + '%' + (unitPassed(u.id) ? '（合格）' : '') : '—'}</td><td>${k.length ? k.length + '件（講師コメント ' + k.reduce((a, x) => a + (x.fb?.length || 0), 0) + '）' : '—'}</td></tr>`; }).join('')}</tbody></table></div></section>` : ''}
    <div class="figures"><div><b>${cnt(S.missionsDone)}</b><span>チャレンジに取り組んだ回数</span></div><div><b>${cnt(mine(S.reflections))}</b><span>ふりかえり</span></div><div><b>${cnt(mine(S.ideas))}</b><span>新しいアイデア</span></div><div><b>${totalStars()}<small style="font-size:.5em">/36</small></b><span>12ステップの星</span></div></div>
    <div class="split"><section class="sheet"><h2>ふりかえりのハイライト</h2><ul class="rows">${refl.slice(0, 4).map((r) => `<li><span class="when">${fmtFull(r.t).slice(0, 11)}</span><span class="title">${esc(r.stamp || '')} 学んだこと：${esc(r.learned || '—')}<span class="sub">おどろいたこと：${esc(r.surprised || '—')}／次にやること：${esc(r.next || '—')}</span></span><span></span></li>`).join('') || '<li class="muted">まだありません</li>'}</ul></section>
    <section class="sheet"><h2>先生からの一言</h2>${lastComment ? `<p>${esc(lastComment.text)}</p><p class="muted">${esc(S.teacher)}・${fmtFull(lastComment.t)}</p>` : '<p class="muted">まだありません</p>'}</section></div>
    <section class="sheet"><h2>12ステップの進み</h2><div class="table-wrap"><table class="data"><thead><tr><th>力</th><th>ステップ</th><th>星</th></tr></thead><tbody>
      ${D.steps.steps.map((s) => { const n = S.steps[s.id]?.stars || 0; return `<tr><td>${esc(P(D.steps.groups.find((g) => g.id === s.group).name))}</td><td>${esc(P(s.name))}（${esc(P(s.easy))}）</td><td aria-label="星${n}">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</td></tr>`; }).join('')}</tbody></table></div></section>`;
  },
  approve(el, rerender) {
    const ws = S.works.filter((w) => w.kid === 'me').sort((a, b) => b.t - a.t);
    el.innerHTML = `${head('保護者の画面', '作品の公開の確認', 'お子さまが「公開したい」とした作品です。保護者の同意の後、本部が内容を確認してから公開されます。公開後に届く反応は定型スタンプのみです。')}
    ${ws.map((w) => `<section class="sheet"><h2>${esc(w.title)} <span class="tag muted">${typeLabel(w.type)}</span> ${statusTag(w.status)}</h2><p>${esc(w.body)}</p>
      ${w.status === 'pending_parent' ? `<div class="row" style="display:flex;gap:8px"><button class="btn accent" data-ok="${w.id}">公開に同意する</button><button class="btn ghost" data-ng="${w.id}">今回は見送る</button></div>` : `<p class="muted">${w.parentOk ? '保護者同意済み' : ''}</p>`}</section>`).join('') || '<div class="notice">確認が必要な作品はありません。子どもの画面の「アイデアのたね畑」や「発表ステージ」から公開をお願いすると、ここに表示されます。</div>'}`;
    el.querySelectorAll('[data-ok]').forEach((b) => b.onclick = () => { const w = S.works.find((x) => x.id === b.dataset.ok); w.parentOk = true; w.status = 'pending_hq'; save(); rerender(); });
    el.querySelectorAll('[data-ng]').forEach((b) => b.onclick = () => { const w = S.works.find((x) => x.id === b.dataset.ng); w.status = 'returned'; save(); rerender(); });
  },
  messages(el) {
    const ms = S.messages.filter((m) => m.kid === 'me').sort((a, b) => a.t - b.t);
    el.innerHTML = `${head('保護者の画面', '先生とのやり取り（閲覧のみ）', `お子さまと担当の ${esc(S.teacher)} のやり取りです。子ども同士のやり取りの機能はありません。`)}
    <section class="sheet"><ul class="rows">${ms.map((m) => `<li><span class="when">${fmtFull(m.t)}</span><span class="title">${m.from === 'teacher' ? `<span class="tag online">先生</span>` : `<span class="tag offline">${esc(S.profile.nickname)}</span>`}${esc(m.text)}</span><span></span></li>`).join('')}</ul></section>`;
  },
  tips(el) {
    el.innerHTML = `${head('保護者の画面', '家庭での声かけヒント', '基本は「ジャッジしない、聴く」。短い声かけの例です。')}
    <div class="cards">${D.content.parentTips.map((t) => `<div class="card"><div class="body"><h2>${esc(t.title)}</h2><p>${esc(t.body)}</p></div></div>`).join('')}</div>`;
  },
};

boot({
  id: 'parent', label: '保護者ページ', who: () => `${S.profile.nickname} さんの保護者`,
  nav: [{ label: '保護者', items: [['report', '今月の成長レポート'], ['kgi', '成長指標（12能力）'], ['approve', '作品の公開の確認'], ['messages', '先生とのやり取り'], ['tips', '声かけヒント']] }],
  views,
});
