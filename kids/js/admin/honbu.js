// 本部（子ども会員）：全メッセージ監視／公開承認キュー／ミッションの追加・編集／バッジ付与ルール／アンケート集計
import { D } from '../data.js';
import { S, save, kidName, allMissions, badgeN } from '../store.js';
import { detect } from '../safety.js';
import { boot, head, esc, P, fmtFull, flagHtml, statusTag, typeLabel, CAT_LABEL } from './common.js';
import { members, saveMembers, addMember, removeMember, setPassword, genPassword, nextNo, byNo, GRADES, GENDERS, gradeNow, acadYear, nextPromotion, stateKey } from '../members.js';

const SHORT = (i) => (i <= 3 ? 'しまコース' : i <= 6 ? 'スタンダード学習' : i <= 9 ? 'ビジネス基礎' : i <= 12 ? 'ビジネス応用' : '実務');
const TIERNAME = (i) => (i <= 3 ? '年長〜小3（しまコース）' : i <= 6 ? '小4〜小6（スタンダード学習）' : i <= 9 ? '中学生（ビジネス基礎）' : i <= 12 ? '高校生（ビジネス応用）' : '大学生・社会人（実務）');
let notice = ''; let editId = null; let delId = null;

const TYPE_JA = { quiz: 'クイズ', estimate: 'ねだん予想', checklist: 'チェック', list: 'こまりごと', roulette: 'ルーレット', naming: 'ネーミング', story: '分岐ストーリー', text: '文章で考える', money: 'お金のミニゲーム', mood: 'こころ' };

const views = {
  members(el, rerender) {
    const M = members(); const list = [...M.list].sort((a, b) => a.no.localeCompare(b.no));
    const gsel = (name, v) => `<select name="${name}" required>${GRADES.map((g, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${g}</option>`).join('')}</select>`;
    const csel = (name, v) => `<select name="${name}" required>${M.courses.map((c) => `<option ${c === v ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>`;
    const rsel = (name, v) => GENDERS.map((g) => `<label style="margin-right:14px"><input type="radio" name="${name}" value="${g}" ${g === v ? 'checked' : ''} required> ${g}</label>`).join('');
    el.innerHTML = `${head('本部（子ども会員）', '会員の登録・管理', `本部が子どもを登録し、会員番号と初期パスワードを教室・保護者に知らせる。会員は会員番号とパスワードでログインすると、自分の学年のサイトに入る（学年を自分で選ぶ画面はない）。学年は毎年4月1日に自動で1つ上がる（次回：${nextPromotion()}）。`)}
    ${notice ? `<div class="notice">${notice}</div>` : ''}
    <section class="sheet"><h2>新しい会員を登録</h2><form class="reg">
      <div class="grid3"><div class="field"><label>名前</label><input type="text" name="name" required maxlength="20" placeholder="例：山田 花子"></div>
        <div class="field"><label>会員番号</label><input type="text" name="no" required maxlength="20" value="${nextNo()}"></div>
        <div class="field"><label>初期パスワード</label><div style="display:flex;gap:6px"><input type="text" name="pw" required minlength="4" maxlength="20" value="${genPassword()}"><button type="button" class="btn ghost small regen">作り直す</button></div></div></div>
      <div class="grid3"><div class="field"><label>学年（${acadYear()}年度の学年）</label>${gsel('grade', 4)}</div>
        <div class="field"><label>男女</label><div>${rsel('gender', '')}</div></div>
        <div class="field"><label>受講コース</label>${csel('course', M.courses[0])}</div></div>
      <p class="muted reg-tier"></p>
      <button class="btn accent">登録する</button></form></section>
    <section class="sheet"><h2>登録済みの会員（${list.length}人）</h2><div class="table-wrap"><table class="data members"><thead><tr><th>会員番号</th><th>名前</th><th>学年（今年度）</th><th>来年度</th><th>サイト</th><th>男女</th><th>受講コース</th><th>パスワード</th><th>操作</th></tr></thead><tbody>
    ${list.map((m) => { const g = gradeNow(m); const ng = Math.min(GRADES.length - 1, g + 1);
      if (editId === m.id) return `<tr><td>${esc(m.no)}</td><td colspan="8"><form class="edit" data-id="${m.id}" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <input type="text" name="name" value="${esc(m.name)}" required maxlength="20" style="width:160px"> ${gsel('grade', g)} <span>${rsel('gender', m.gender)}</span> ${csel('course', m.course)}
        <button class="btn accent small">保存</button><button type="button" class="btn ghost small cancel">やめる</button></form></td></tr>`;
      return `<tr><td><b>${esc(m.no)}</b>${m.demo ? ' <span class="tag muted">見本</span>' : ''}</td><td>${esc(m.name)}</td><td>${GRADES[g]}</td><td>${GRADES[ng]}</td><td>${SHORT(g)}</td><td>${esc(m.gender)}</td><td>${esc(m.course)}</td>
        <td>${m.initial ? '<span class="tag offline">初期のまま</span>' : '<span class="tag online">変更済み</span>'}</td>
        <td><div style="display:flex;flex-wrap:wrap;gap:4px;min-width:220px"><button class="btn ghost small" data-edit="${m.id}">編集</button> <button class="btn ghost small" data-reissue="${m.id}">パスワード再発行</button> <button class="btn ghost small" data-open="${m.id}">子どもの画面で確認</button> <button class="btn ${delId === m.id ? 'danger' : 'ghost'} small" data-del="${m.id}">${delId === m.id ? '本当に削除' : '削除'}</button></div></td></tr>`; }).join('')}
    </tbody></table></div></section>
    <section class="sheet"><h2>受講コースの選択肢</h2><p>${M.courses.map((c, i) => `<span class="tag" style="margin-right:6px">${esc(c)} <button class="btn ghost small" data-rmc="${i}" aria-label="${esc(c)}を削除" style="padding:0 6px">×</button></span>`).join('')}</p>
      <form class="addc" style="display:flex;gap:8px"><input type="text" name="c" maxlength="30" placeholder="例：週1回・教室コース" required style="max-width:320px"><button class="btn small">追加</button></form>
      <p class="muted">見本のコース名は仮のもの。実際のコース名に置きかえて使う。</p></section>`;
    notice = '';
    const f = el.querySelector('.reg');
    const tierNote = () => { el.querySelector('.reg-tier').textContent = `→ ログインすると「${TIERNAME(+f.grade.value)}」のサイトに入る。`; };
    f.grade.onchange = tierNote; tierNote();
    f.querySelector('.regen').onclick = () => { f.pw.value = genPassword(); };
    f.onsubmit = async (e) => {
      e.preventDefault(); const no = f.no.value.trim();
      if (byNo(no)) { notice = `会員番号 ${esc(no)} はすでに使われている。`; return rerender(); }
      await addMember({ no, name: f.name.value.trim(), gradeIdx: +f.grade.value, gender: f.gender.value, course: f.course.value, password: f.pw.value });
      notice = `<b>登録しました。</b>${esc(f.name.value)}さん　会員番号 <b>${esc(no)}</b>　初期パスワード <b>${esc(f.pw.value)}</b><br>この初期パスワードは今だけ表示される。教室・保護者に伝えること（はじめてのログインで本人が変更する）。`;
      rerender();
    };
    el.querySelectorAll('[data-edit]').forEach((b) => b.onclick = () => { editId = b.dataset.edit; delId = null; rerender(); });
    el.querySelector('.edit .cancel')?.addEventListener('click', () => { editId = null; rerender(); });
    el.querySelector('.edit')?.addEventListener('submit', (e) => {
      e.preventDefault(); const fm = e.currentTarget; const m = M.list.find((x) => x.id === fm.dataset.id);
      m.name = fm.name.value.trim(); m.gender = fm.gender.value; m.course = fm.course.value;
      if (+fm.grade.value !== gradeNow(m)) m.grade = { idx: +fm.grade.value, year: acadYear() };
      saveMembers(); editId = null; notice = `${esc(m.name)}さんの登録内容を更新した。`; rerender();
    });
    el.querySelectorAll('[data-reissue]').forEach((b) => b.onclick = async () => {
      const m = M.list.find((x) => x.id === b.dataset.reissue); const pw = genPassword(); await setPassword(m, pw, true);
      notice = `${esc(m.name)}さん（${esc(m.no)}）の新しい初期パスワード：<b>${esc(pw)}</b>（今だけ表示。次のログインで本人が変更する）`; rerender();
    });
    el.querySelectorAll('[data-open]').forEach((b) => b.onclick = () => {
      try { localStorage.setItem('ceokids.session.v1', JSON.stringify({ id: b.dataset.open, t: Date.now(), staff: true })); } catch {}
      window.open('index.html#/home', '_blank');
    });
    el.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => {
      if (delId !== b.dataset.del) { delId = b.dataset.del; return rerender(); }
      const m = M.list.find((x) => x.id === delId); removeMember(delId); delId = null; notice = `${esc(m.name)}さんを削除した。`; rerender();
    });
    el.querySelectorAll('[data-rmc]').forEach((b) => b.onclick = () => { if (M.courses.length <= 1) return; M.courses.splice(+b.dataset.rmc, 1); saveMembers(); rerender(); });
    el.querySelector('.addc').onsubmit = (e) => { e.preventDefault(); const c = e.currentTarget.c.value.trim(); if (c && !M.courses.includes(c)) { M.courses.push(c); saveMembers(); } rerender(); };
  },
  research(el) {
    const R = D.research.items; const tiers = [['junior', '小4〜小6'], ['middle', '中学生'], ['senior', '高校生'], ['pro', '大学生・社会人']];
    const used = (id) => tiers.map(([t, l]) => `${l} ${(D.study[t] || []).filter((u) => u.research.includes(id)).length}`).join('／');
    el.innerHTML = `${head('本部（子ども会員）', '教材の根拠（研究データベース）', esc(D.research._note))}
    <section class="sheet"><h2>区分</h2><p>A：質の高いメタ分析・系統的レビュー（主要方針）／B：ランダム化比較試験等（教材・指導）／C：縦断・観察研究（発達特性）／F：公的・国際教育基準（到達目標・体系）／H：理論・独自仮説（実証対象）</p></section>
    <section class="sheet"><div class="table-wrap"><table class="data"><thead><tr><th>研究ID</th><th>分野</th><th>資料</th><th>内容</th><th>区分（仮）</th><th>関係する能力</th><th>ひも付く単元数</th></tr></thead><tbody>
    ${R.map((r) => `<tr><td><b>${esc(r.id)}</b></td><td>${esc(r.field)}</td><td>${esc(r.source)}</td><td>${esc(r.title)}</td><td>${esc(r.grade)}</td><td>${r.abilities.join(' ')}</td><td>${used(r.id)}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="sheet"><h2>12能力と単元</h2><div class="table-wrap"><table class="data"><thead><tr><th>能力</th>${tiers.map(([, l]) => `<th>${l}</th>`).join('')}</tr></thead><tbody>
    ${D.study.abilities.map((a) => `<tr><td><b>${a.id}</b> ${esc(a.name)}</td>${tiers.map(([t]) => `<td>${(D.study[t] || []).filter((u) => u.abilities.includes(a.id)).map((u) => `${u.month}月 ${esc(u.title)}`).join('<br>') || '—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  },
  monitor(el, rerender) {
    const onlyNg = location.hash.includes('/ng');
    const ms = [...S.messages].sort((a, b) => b.t - a.t).filter((m) => !onlyNg || !detect(m.text).ok);
    const ngCount = S.messages.filter((m) => !detect(m.text).ok).length;
    el.innerHTML = `${head('本部（子ども会員）', '全メッセージ監視', '子ども⇄先生のすべてのやり取りと、送信前に止めた入力の記録です。個人情報・暴言の兆候は赤く表示します。')}
    <div class="figures"><div><b>${S.messages.length}</b><span>メッセージ</span></div><div><b>${ngCount}</b><span>要確認のメッセージ</span></div><div><b>${S.blocked.length}</b><span>送信前に止めた入力</span></div><div><b>0</b><span>子ども同士のやり取り（機能なし）</span></div></div>
    <p><a class="btn ${onlyNg ? 'ghost' : ''} small" href="#monitor">すべて</a> <a class="btn ${onlyNg ? '' : 'ghost'} small" href="#monitor/ng">要確認のみ</a></p>
    <section class="sheet"><h2>送信前に止めた入力（NGワード検知）</h2><div class="table-wrap"><table class="data"><thead><tr><th>日時</th><th>子ども</th><th>場所</th><th>入力</th><th>種類</th></tr></thead><tbody>
      ${S.blocked.sort((a, b) => b.t - a.t).map((b) => `<tr style="background:#fdeeec"><td>${fmtFull(b.t)}</td><td>${esc(kidName(b.kid))}</td><td>${esc(b.where)}</td><td>${esc(b.text)}</td><td>${b.cats.map((c) => `<span class="tag warn">${CAT_LABEL[c]}</span>`).join('')}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">記録はありません</td></tr>'}</tbody></table></div></section>
    <section class="sheet"><h2>メッセージ一覧</h2><div class="table-wrap"><table class="data"><thead><tr><th>日時</th><th>子ども</th><th>送信者</th><th>内容</th></tr></thead><tbody>
      ${ms.map((m) => `<tr ${detect(m.text).ok ? '' : 'style="background:#fdeeec"'}><td>${fmtFull(m.t)}</td><td>${esc(kidName(m.kid))}</td><td>${m.from === 'teacher' ? '先生' : '子ども'}</td><td>${flagHtml(m.text)}</td></tr>`).join('')}</tbody></table></div></section>`;
  },
  queue(el, rerender) {
    const ws = [...S.works].sort((a, b) => b.t - a.t);
    const pend = ws.filter((w) => w.status === 'pending_hq'); const wait = ws.filter((w) => w.status === 'pending_parent'); const pub = ws.filter((w) => w.status === 'published');
    const card = (w, act) => `<section class="sheet"><h3 style="margin-top:0">${esc(w.title)} <span class="tag muted">${typeLabel(w.type)}</span> ${statusTag(w.status)}</h3><p class="muted">${esc(kidName(w.kid))}・${fmtFull(w.t)}・保護者${w.parentOk ? '同意済み' : '未確認'}</p><p>${flagHtml(w.body)}</p>${act}</section>`;
    el.innerHTML = `${head('本部（子ども会員）', '公開承認キュー', '流れ：子どもが公開を依頼 → 保護者が同意 → 本部が内容を確認して公開。公開後の反応は定型スタンプのみです。')}
    <h2>本部の承認待ち（${pend.length}）</h2>${pend.map((w) => card(w, `<p style="display:flex;gap:8px"><button class="btn accent small" data-pub="${w.id}">承認して公開</button><button class="btn ghost small" data-ret="${w.id}">差し戻す</button></p>`)).join('') || '<div class="notice">承認待ちはありません。</div>'}
    <h2>保護者の確認待ち（${wait.length}）</h2>${wait.map((w) => card(w, '<p class="muted">保護者の同意後に承認できます。</p>')).join('') || '<p class="muted">ありません</p>'}
    <h2>公開中（${pub.length}）</h2>${pub.map((w) => card(w, `<p>スタンプ：${D.content.stamps.map((s) => `${esc(s.label)} ${w.stamps[s.id] || 0}`).join('／')}</p><button class="btn danger small" data-ret="${w.id}">非公開に戻す</button>`)).join('')}`;
    el.querySelectorAll('[data-pub]').forEach((b) => b.onclick = () => { const w = S.works.find((x) => x.id === b.dataset.pub); if (!w.parentOk) return; w.status = 'published'; w.t = Date.now(); save(); rerender(); });
    el.querySelectorAll('[data-ret]').forEach((b) => b.onclick = () => { S.works.find((x) => x.id === b.dataset.ret).status = 'returned'; save(); rerender(); });
  },
  missions(el, rerender) {
    const all = [...D.missions.missions, ...S.admin.customMissions];
    el.innerHTML = `${head('本部（子ども会員）', 'チャレンジ（ミッション）の追加・編集', `いま公開中 ${allMissions().length} 個。「お休み」にすると子どもの画面から消えます。標準のミッションは data/missions.json で編集できます。`)}
    <section class="sheet"><h2>新しいミッションを追加</h2><form class="add">
      <div class="grid2"><div class="field"><label>タイトル（やさしい版・ひらがな）</label><input name="te" required maxlength="40" placeholder="れい：かぞくに インタビュー"></div><div class="field"><label>タイトル（ふつう版）</label><input name="ts" maxlength="40" placeholder="例：家族にインタビュー"></div></div>
      <div class="field"><label>説明（子どもに見せる一文）</label><input name="lead" required maxlength="80"></div>
      <div class="grid3"><div class="field"><label>種類</label><select name="type"><option value="text">文章で考える</option><option value="quiz">3択クイズ（1問）</option></select></div><div class="field"><label>入れ替え</label><select name="freq"><option value="daily">毎日の枠</option><option value="weekly">今週のスペシャル</option></select></div><div class="field"><label>コイン</label><input name="coins" type="number" min="5" max="50" value="15"></div></div>
      <div class="field"><label>問いかけ（文章）／クイズの問題</label><input name="prompt" required maxlength="100"></div>
      <div class="grid3 quizonly"><div class="field"><label>選択肢1（正解）</label><input name="c0"></div><div class="field"><label>選択肢2</label><input name="c1"></div><div class="field"><label>選択肢3</label><input name="c2"></div></div>
      <div class="field quizonly"><label>解説</label><input name="why" maxlength="120"></div>
      <button class="btn accent">追加する</button></form></section>
    <section class="sheet"><h2>ミッション一覧（${all.length}）</h2><div class="table-wrap"><table class="data"><thead><tr><th>タイトル</th><th>種類</th><th>枠</th><th>コイン</th><th>状態</th></tr></thead><tbody>
      ${all.map((m) => { const off = S.admin.missionOff.includes(m.id); const custom = S.admin.customMissions.includes(m);
        return `<tr><td>${esc(P(m.title))}${custom ? ' <span class="tag solid">追加</span>' : ''}</td><td>${TYPE_JA[m.type] || m.type}</td><td>${m.freq === 'weekly' ? '今週' : '毎日'}</td><td>${m.coins}</td><td><button class="btn ${off ? 'ghost' : ''} small" data-toggle="${m.id}">${off ? 'お休み中' : '公開中'}</button>${custom ? ` <button class="btn danger small" data-del="${m.id}">削除</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div></section>`;
    const f = el.querySelector('.add');
    const sync = () => el.querySelectorAll('.quizonly').forEach((x) => { x.style.display = f.type.value === 'quiz' ? '' : 'none'; });
    f.type.onchange = sync; sync();
    f.onsubmit = (e) => {
      e.preventDefault();
      const g = (n) => f[n].value.trim();
      const m = { id: 'c' + Date.now(), type: g('type'), freq: g('freq'), coins: +g('coins') || 15, icon: g('type') === 'quiz' ? 'puzzle' : 'star', title: { e: g('te'), s: g('ts') || g('te') }, lead: { e: g('lead'), s: g('lead') } };
      if (m.type === 'quiz') {
        const ch = [g('c0'), g('c1'), g('c2')].filter(Boolean); if (ch.length < 2) { alert('選択肢を2つ以上入れてください'); return; }
        const order = ch.map((c, i) => [c, i]).sort(() => Math.random() - 0.5);
        m.questions = [{ q: g('prompt'), choices: order.map((x) => x[0]), answer: order.findIndex((x) => x[1] === 0), why: g('why') || 'よく かんがえたね！' }];
      } else m.prompt = g('prompt');
      S.admin.customMissions.push(m); save(); rerender();
    };
    el.querySelectorAll('[data-toggle]').forEach((b) => b.onclick = () => { const id = b.dataset.toggle; const o = S.admin.missionOff; o.includes(id) ? o.splice(o.indexOf(id), 1) : o.push(id); save(); rerender(); });
    el.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => { S.admin.customMissions = S.admin.customMissions.filter((m) => m.id !== b.dataset.del); save(); rerender(); });
  },
  badges(el, rerender) {
    const KEY_JA = { visits: '来島日数', missions: 'クリアしたミッション数', reflections: 'ふりかえり回数', ideas: 'アイデア数', flowers: '花が咲いたアイデア数', stars: '12ステップの星', company_days: 'ミニ会社の営業日数', failures: 'しっぱい図鑑への記録', future: '未来年表の作成', script: '発表台本の作成', messages: '先生への連絡', stories_read: 'ロールモデルを読んだ数' };
    el.innerHTML = `${head('本部（子ども会員）', 'バッジ付与ルール', '条件の数を変えると、子どもの画面にすぐ反映されます（もらったバッジは取り消しません）。比較・順位の表示はしません。')}
    <section class="sheet"><div class="table-wrap"><table class="data"><thead><tr><th>バッジ</th><th>条件</th><th>必要な数</th></tr></thead><tbody>
      ${D.badges.badges.map((b) => `<tr><td><b>${esc(P(b.name))}</b></td><td>${KEY_JA[b.rule.key] || b.rule.key}</td><td><input type="number" min="1" max="99" value="${badgeN(b)}" data-b="${b.id}" style="width:90px"></td></tr>`).join('')}</tbody></table></div>
      <p><button class="btn accent save">保存する</button> <span class="muted saved"></span></p></section>`;
    el.querySelector('.save').onclick = () => { el.querySelectorAll('[data-b]').forEach((i) => { S.admin.badgeN[i.dataset.b] = Math.max(1, +i.value || 1); }); save(); el.querySelector('.saved').textContent = '保存しました'; };
  },
  survey(el) {
    const sv = S.survey.filter((s) => s.sat || s.wants?.length);
    const sats = sv.filter((s) => s.sat).map((s) => s.sat);
    const avg = sats.length ? (sats.reduce((a, b) => a + b, 0) / sats.length).toFixed(1) : '—';
    const dist = [5, 4, 3, 2, 1].map((n) => [n, sats.filter((x) => x === n).length]);
    const wants = {}; sv.forEach((s) => (s.wants || []).forEach((w) => { wants[w] = (wants[w] || 0) + 1; }));
    const max = Math.max(1, ...Object.values(wants), ...dist.map((d) => d[1]));
    const bar = (label, n) => `<div style="display:grid;grid-template-columns:10em 1fr 2.5em;gap:8px;align-items:center;margin:6px 0"><span>${label}</span><div style="background:#eef1f9;border-radius:4px;height:16px"><div style="width:${n / max * 100}%;background:var(--orange);height:100%;border-radius:4px"></div></div><b>${n}</b></div>`;
    el.innerHTML = `${head('本部（子ども会員）', '子どものアンケート集計', 'ふりかえりの泉で回答された、授業の満足度とやってみたいことです（サンプル＋この端末での回答）。')}
    <div class="figures"><div><b>${sv.length}</b><span>回答数</span></div><div><b>${avg}</b><span>満足度の平均（5点満点）</span></div><div><b>${Object.keys(wants).length}</b><span>やってみたいことの種類</span></div><div><b>${new Set(sv.map((s) => s.kid)).size}</b><span>回答した子ども</span></div></div>
    <div class="split"><section class="sheet"><h2>やってみたいこと</h2>${Object.entries(wants).sort((a, b) => b[1] - a[1]).map(([w, n]) => bar(esc(w), n)).join('')}</section>
    <section class="sheet"><h2>授業の満足度</h2>${dist.map(([n, c]) => bar('★'.repeat(n), c)).join('')}</section></div>`;
  },
};

boot({
  id: 'honbu-kids', label: '本部（子ども会員）', who: () => '本部 管理者',
  nav: [{ label: '子ども会員の管理', items: [['members', '会員の登録・管理'], ['monitor', '全メッセージ監視'], ['queue', '公開承認キュー'], ['missions', 'ミッションの追加・編集'], ['badges', 'バッジ付与ルール'], ['survey', 'アンケート集計']] }, { label: '教育研究', items: [['research', '教材の根拠（研究DB）']] }],
  views,
});
