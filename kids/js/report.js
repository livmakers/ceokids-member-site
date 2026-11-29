// 上部バーの「PDF」：プロフィールとサイト内の進捗を、A4・1ページのPDFにしてダウンロードする。
// 画面の中で1ページ分のレポートを組み立て、画像にしてPDFに貼る（ライブラリは vendor/ に同梱。外部送信なし）。
import { D } from './data.js';
import { S, tier, isStudy, units, testOf, unitPassed, currentKyu, medalOf, metrics, TIERS, COURSE, GRADES, gradeIdx, yearsIn, totalPassed, jukou } from './store.js';
import { toast } from './fx.js';
import { esc, plain } from './util.js';
import { nextPromotion } from './members.js';

const loadJs = (src) => new Promise((ok, ng) => {
  if (document.querySelector(`script[src="${src}"]`)) return ok();
  const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ng(new Error(src)); document.head.append(s);
});
const day = (t) => { const d = new Date(t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; };
const pct = (v) => `${Math.round((v || 0) * 100)}%`;
const nm = (x) => plain(typeof x === 'string' ? x : (x?.a ?? x?.s ?? x?.e ?? ''));
const KGI = ['', '支援を受けて', '基本を理解', '自分で実践', '場面を変えて活用', '協力・応用・改善'];

function profileRows() {
  const m = S.member || {}; const gi = gradeIdx();
  return [['名前', m.name || S.profile.nickname], ['会員番号', m.no || '—'], ['学年', `${GRADES[gi] ?? '—'}（次の進級：${nextPromotion()}）`], ['男女', m.gender || '—'],
    ['受講コース', m.course || '—'], ['学習コース', `${COURSE[tier()]}（${TIERS[tier()]}）`], ['教室', S.classroom], ['在籍', `${yearsIn()}年目`], ...(jukou()?.total ? [['受講回数', `${jukou().done} / ${jukou().total}${jukou().unit}（残り${jukou().left}${jukou().unit}）`]] : [])];
}
function studyBody() {
  const us = units(); const done = us.filter((u) => unitPassed(u.id)).length; const md = medalOf(); const k = currentKyu();
  const tasks = S.study.tasks.filter((x) => x.kid === 'me' && x.tier === tier()); const reviews = us.reduce((a, u) => a + ((testOf(u.id)?.reviews || []).length), 0);
  const kg = (who) => { const a = (S.kgi?.[who] || []).filter((x) => x.tier !== 'kids'); return a[a.length - 1] || null; };
  const T0 = kg('teacher'), S0 = kg('self'), P0 = kg('parent');
  const fb = tasks.flatMap((x) => x.fb || []).sort((a, b) => b.t - a.t)[0];
  return `<div class="r-figs"><div><small>習熟度</small><b>${done} / ${us.length}</b><span>単元</span></div><div><small>現在の級</small><b>${k ? `${k}級` : '—'}</b><span>${esc(nm(md?.name))}メダル</span></div>
    <div><small>合格した級（累計）</small><b>${totalPassed()}</b><span>個</span></div><div><small>提出したミッション</small><b>${tasks.length}</b><span>件</span></div><div><small>復習（想起練習）</small><b>${reviews}</b><span>回</span></div></div>
    <div class="r-bar"><i style="width:${us.length ? Math.round(done / us.length * 100) : 0}%"></i></div>
    <h3>単元の進み具合</h3><table class="r-t"><thead><tr><th>月</th><th>級</th><th>単元</th><th>最高点</th><th>合格日</th></tr></thead><tbody>
    ${us.map((u) => { const r = testOf(u.id); return `<tr><td>${u.month}月</td><td>${u.kyu}級</td><td>${esc(u.title)}</td><td>${r ? pct(r.best) : '—'}</td><td>${r?.passT ? day(r.passT) : '—'}</td></tr>`; }).join('')}</tbody></table>
    <h3>12能力の成長指標（5段階）</h3><div class="r-2">${[0, 6].map((st) => `<table class="r-t r-k"><thead><tr><th>能力</th><th>講師</th><th>本人</th><th>保護者</th></tr></thead><tbody>
    ${D.study.abilities.slice(st, st + 6).map((a) => `<tr><td>${a.id} ${esc(a.name)}</td><td>${T0?.v?.[a.id] ?? '—'}</td><td>${S0?.v?.[a.id] ?? '—'}</td><td>${P0?.v?.[a.id] ?? '—'}</td></tr>`).join('')}</tbody></table>`).join('')}</div>
    <p class="r-note">5段階：1 ${KGI[1]}／2 ${KGI[2]}／3 ${KGI[3]}／4 ${KGI[4]}／5 ${KGI[5]}</p>
    ${fb ? `<h3>講師からの最新コメント（${day(fb.t)}）</h3><p class="r-c">${esc(fb.text)}</p>` : ''}`;
}
function kidsBody() {
  const m = metrics(); const k = currentKyu(); const md = medalOf();
  const got = D.badges.badges.filter((b) => S.badges[b.id]);
  return `<div class="r-figs"><div><small>いまの級</small><b>${k ? `${k}級` : '—'}</b><span>${esc(nm(md?.name))}メダル</span></div><div><small>コイン</small><b>${S.coins}</b><span>まい</span></div>
    <div><small>バッジ</small><b>${got.length}</b><span>こ</span></div><div><small>チャレンジ</small><b>${m.missions}</b><span>かい</span></div><div><small>12ステップの星</small><b>${m.stars}</b><span>こ</span></div></div>
    <h3>がんばったこと</h3><table class="r-t"><tbody>
      <tr><th>サイトに来た日</th><td>${m.visits}日（れんぞく ${S.visits.streak}日）</td><th>ふりかえり</th><td>${m.reflections}かい</td></tr>
      <tr><th>アイデア</th><td>${m.ideas}こ（花がさいた ${m.flowers}こ）</td><th>先生への手紙</th><td>${m.messages}通</td></tr>
      <tr><th>読んだお話</th><td>${m.stories_read}こ</td><th>提出した作品</th><td>${m.submitted}こ</td></tr></tbody></table>
    <h3>もらったバッジ</h3><p class="r-badges">${got.map((b) => `<span>${esc(nm(b.name))}</span>`).join('') || 'まだありません'}</p>`;
}

export async function downloadReport() {
  toast('PDFを作成しています…');
  try { await loadJs('vendor/html2canvas.min.js'); await loadJs('vendor/jspdf.umd.min.js'); } catch { toast('PDFの部品を読み込めませんでした。'); return; }
  const box = document.createElement('div'); box.className = 'report-a4'; box.setAttribute('data-nofuri', '');
  box.innerHTML = `<header><div><small>CEOキッズアカデミー</small><h1>${isStudy() ? '学習レポート' : 'がんばり レポート'}</h1></div><div class="r-date">発行日：${day(Date.now())}</div></header>
    <h2>プロフィール</h2><table class="r-t r-p"><tbody>${profileRows().reduce((a, r, i, arr) => (i % 2 ? a : a + `<tr><th>${r[0]}</th><td>${esc(r[1])}</td>${arr[i + 1] ? `<th>${arr[i + 1][0]}</th><td>${esc(arr[i + 1][1])}</td>` : '<th></th><td></td>'}</tr>`), '')}</tbody></table>
    <h2>サイト内の進捗</h2>${isStudy() ? studyBody() : kidsBody()}
    <footer>このレポートは会員サイトの記録から自動で作成しました（確認用プレビューのサンプルを含みます）。</footer>`;
  document.body.append(box);
  try {
    await document.fonts?.ready;
    const canvas = await window.html2canvas(box, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
    const { jsPDF } = window.jspdf; const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const w = 210, h = Math.min(297, canvas.height * w / canvas.width);
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, w, h);
    const fname = `CEOkids_report_${(S.member?.no || 'member').replace(/[^\w-]/g, '')}_${day(Date.now()).replace(/\//g, '')}.pdf`; // 日本語のファイル名は端末によって落ちるため英数字にする
    const url = URL.createObjectURL(pdf.output('blob')); const link = document.createElement('a');
    link.href = url; link.download = fname; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('PDFをダウンロードしました。');
  } catch (e) { console.error(e); toast('PDFを作成できませんでした。'); } finally { box.remove(); }
}
