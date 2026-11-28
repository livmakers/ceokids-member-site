import { requireUser } from '@/lib/auth';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { changePassword, updateAccount } from '../actions';

export const metadata = { title: 'アカウント設定' };

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; reset?: string }> }) {
  const sp = await searchParams;
  const { profile, user } = await requireUser();
  const addUrl = process.env.NEXT_PUBLIC_LINE_ADD_URL;
  return (
    <>
      <PageHead eyebrow="Account" title="アカウント設定" lead={user.email ?? ''} />
      <Flash msg={sp.msg} err={sp.err} />
      {sp.reset && <div className="notice warn">新しいパスワードを下の欄で設定してください。</div>}
      <div className="split">
        <section className="sheet reveal">
          <h2>連絡先と受け取り方法</h2>
          <form action={updateAccount} className="stack">
            <div className="field"><label>お名前（表示名）</label><input type="text" name="display_name" defaultValue={profile.display_name ?? ''} /></div>
            <div className="field"><label>電話番号</label><input type="tel" name="phone" defaultValue={profile.phone ?? ''} /></div>
            <div className="field"><label>LINE ID</label><input type="text" name="line_id" defaultValue={profile.line_id ?? ''} /><small>本部との連絡用に表示されます。一斉配信の受け取りには右の「LINE連携」も必要です。</small></div>
            <div className="field"><span>本部からの一斉配信の受け取り方法</span>
              <div className="choices">
                {[['email', 'メール'], ['line', 'LINE'], ['both', 'メールとLINE両方']].map(([v, l]) => <label key={v}><input type="radio" name="notify_channel" value={v} defaultChecked={profile.notify_channel === v} /> {l}</label>)}
              </div>
            </div>
            <div><Submit>保存</Submit></div>
          </form>
        </section>
        <section className="sheet reveal">
          <h2>LINE連携</h2>
          {profile.line_user_id ? (
            <div className="notice">LINE連携は完了しています。本部からの連絡がLINEにも届きます。</div>
          ) : (
            <>
              <ol>
                <li>CEOキッズアカデミー本部の公式LINEを友だち追加{addUrl && <>：<a href={addUrl} target="_blank" rel="noreferrer">友だち追加はこちら</a></>}</li>
                <li>トーク画面で、下の<b>連携コード</b>をそのまま送信</li>
                <li>「連携しました」と返信が来たら完了</li>
              </ol>
              <p className="code">{profile.line_link_code}</p>
            </>
          )}
        </section>
      </div>
      <section className="sheet reveal">
        <h2>パスワード変更</h2>
        <form action={changePassword} className="stack" style={{ maxWidth: 420 }}>
          <div className="field"><label>新しいパスワード（8文字以上）</label><input type="password" name="password" minLength={8} required autoComplete="new-password" /></div>
          <div className="field"><label>確認のためもう一度</label><input type="password" name="password2" minLength={8} required autoComplete="new-password" /></div>
          <div><Submit>変更する</Submit></div>
        </form>
      </section>
    </>
  );
}
