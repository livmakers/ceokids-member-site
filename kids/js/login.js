// 初回のパスワード変更画面（ログイン自体はサイト共通のトップ login.html）
import { current, setPassword } from './members.js';
import { esc, $ } from './util.js';

// 最初のログインでは、初期パスワードを自分のパスワードに変える
export function changePassword(done, first) {
  const m = current(); if (!m) return location.replace('../login.html');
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
