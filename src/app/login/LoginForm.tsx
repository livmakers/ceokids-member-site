'use client';
import { useActionState, useState } from 'react';
import { signIn, resetPassword } from './actions';

export default function LoginForm({ next }: { next?: string }) {
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [s1, a1, p1] = useActionState(signIn, null as any);
  const [s2, a2, p2] = useActionState(resetPassword, null as any);
  if (mode === 'reset') return (
    <form action={a2} className="stack">
      <h2 className="mt0">パスワードの再設定</h2>
      {s2?.error && <div className="notice error">{s2.error}</div>}
      {s2?.ok && <div className="notice">{s2.ok}</div>}
      <div className="field"><label htmlFor="email">メールアドレス</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
      <button type="submit" className="btn" disabled={p2}>{p2 ? '送信中…' : '再設定メールを送る'}</button>
      <button type="button" className="btn ghost" onClick={() => setMode('login')}>ログインに戻る</button>
    </form>
  );
  return (
    <form action={a1} className="stack">
      <div><h2>ログイン</h2><p className="muted mb0">本部から届いたメールアドレスとパスワードを入力してください。</p></div>
      {s1?.error && <div className="notice error">{s1.error}</div>}
      <input type="hidden" name="next" value={next || '/'} />
      <div className="field"><label htmlFor="email">メールアドレス</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
      <div className="field"><label htmlFor="password">パスワード</label><input id="password" name="password" type="password" required autoComplete="current-password" /></div>
      <button type="submit" className="btn" disabled={p1}>{p1 ? '確認中…' : 'ログイン'}</button>
      <button type="button" className="btn ghost" onClick={() => setMode('reset')}>パスワードを忘れた方</button>
    </form>
  );
}
