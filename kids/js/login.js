// ログイン画面と、初回のパスワード変更画面
import { login, current, setPassword, members, GRADES, gradeNow, DEMO_PASSWORD, mustChange } from './members.js';
import { esc, $ } from './util.js';


const TIERNAME = (i) => (i <= 3 ? '年長〜小3' : i <= 6 ? '小4〜小6' : i <= 9 ? '中学生' : i <= 12 ? '高校生' : '大学生・社会人');

export function loginView(done) {
  $('#tabbar').innerHTML = ''; $('#khead').innerHTML = '';
  document.body.className = 'login-page';
  const demo = (members()?.list || []).filter((m) => m.demo);
  $('#view').innerHTML = `<section class="kcard login-card">
    <div class="center"><img src="assets/svg/mascot.svg" alt="" width="96" height="96"><h1>CEOキッズ 会員サイト</h1><p class="muted">会員番号とパスワードを入れてください（かいいん ばんごうと パスワードを いれてね）</p></div>
    <form class="login" autocomplete="on">
      <label class="field"><span>会員番号</span><input class="kin" name="no" autocomplete="username" inputmode="latin" placeholder="CK-00000" required></label>
      <label class="field"><span>パスワード</span><input class="kin" name="pw" type="password" autocomplete="current-password" required></label>
      <p class="err" role="alert"></p>
      <button class="kbtn wide">ログイン</button>
    </form>
    <p class="muted small-note">会員番号と最初のパスワードは、教室からお知らせします。わからないときは、おうちの人か先生に聞いてください。</p>
  </section>
  ${demo.length ? `<section class="kcard cream demo-accounts" data-nofuri><h2>確認用の見本会員（プレビューのみ）</h2><p class="muted">本部の管理画面で登録した会員でもログインできます。見本会員の最初のパスワードはすべて <b>${DEMO_PASSWORD}</b> です。</p>
    <ul class="klist">${demo.map((m) => `<li><div class="tx"><b>${esc(m.no)}　${esc(m.name)}</b><small>${GRADES[gradeNow(m)]}（${TIERNAME(gradeNow(m))}）・${esc(m.course)}</small></div><button class="kbtn small sub" data-no="${esc(m.no)}">入力する</button></li>`).join('')}</ul></section>` : ''}`;
  const f = $('#view').querySelector('.login');
  $('#view').querySelectorAll('[data-no]').forEach((b) => b.onclick = () => { f.no.value = b.dataset.no; f.pw.value = m0(b.dataset.no) ? DEMO_PASSWORD : ''; f.pw.focus(); });
  const m0 = (no) => demo.find((m) => m.no === no && m.initial);
  f.onsubmit = async (e) => {
    e.preventDefault(); const r = await login(f.no.value, f.pw.value);
    if (!r.ok) { f.querySelector('.err').textContent = r.why; return; }
    if (mustChange()) return changePassword(done, true);
    done();
  };
}

// 最初のログインでは、初期パスワードを自分のパスワードに変える
export function changePassword(done, first) {
  const m = current(); if (!m) return loginView(done);
  $('#tabbar').innerHTML = ''; $('#khead').innerHTML = '';
  $('#view').innerHTML = `<section class="kcard login-card"><h1>${first ? 'はじめてのログイン' : 'パスワードの変更'}</h1>
    <p>${esc(m.name)}さん、ようこそ。${first ? '最初のパスワードを、自分だけのパスワードに変えてください（さいしょの パスワードを かえてね）。' : ''}</p>
    <form class="pwf"><label class="field"><span>新しいパスワード（4文字以上）</span><input class="kin" name="a" type="password" autocomplete="new-password" minlength="4" required></label>
    <label class="field"><span>もう一度</span><input class="kin" name="b" type="password" autocomplete="new-password" minlength="4" required></label>
    <p class="err" role="alert"></p><button class="kbtn wide">変更してはじめる</button></form>
    <p class="muted small-note">パスワードは人に教えないでください。忘れたときは、教室で再発行できます。</p></section>`;
  const f = $('#view').querySelector('.pwf');
  f.onsubmit = async (e) => {
    e.preventDefault(); const err = f.querySelector('.err');
    if (f.a.value.length < 4) { err.textContent = '4文字以上にしてください。'; return; }
    if (f.a.value !== f.b.value) { err.textContent = '2つのパスワードが同じではありません。'; return; }
    await setPassword(m, f.a.value, false); done();
  };
}
