import { requireUser } from '@/lib/auth';
import { fmtDateTime } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { sendInquiry } from '../actions';

export const metadata = { title: '本部へ問い合わせ' };
const CATS = ['授業・カリキュラム', '集客・広告', '契約・請求', 'システム・ログイン', 'ビジネスコンテスト', 'その他'];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile } = await requireUser();
  const { data: mine } = await supabase.from('inquiries').select('id,subject,status,created_at').eq('user_id', profile.id).order('created_at', { ascending: false }).limit(10);
  return (
    <>
      <PageHead eyebrow="Contact" title="本部へ問い合わせ" lead="送信内容は本部（info@ceokidsacademy.com）に届きます。返信はご登録のメールアドレス宛てにお送りします。" />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal">
        <form action={sendInquiry} className="stack">
          <div className="grid2">
            <div className="field"><label>種別</label><select name="category">{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>件名</label><input type="text" name="subject" required maxLength={120} /></div>
          </div>
          <div className="field"><label>内容</label><textarea name="body" required style={{ minHeight: 200 }} /></div>
          <div><Submit className="btn accent">本部へ送信する</Submit></div>
        </form>
      </section>
      {!!mine?.length && (
        <section className="sheet reveal">
          <h2>送信履歴</h2>
          <ul className="rows">{mine.map((m) => <li key={m.id}><span className="when">{fmtDateTime(m.created_at)}</span><span className="title">{m.subject}</span><span className={`tag ${m.status === 'done' ? 'muted' : 'warn'}`}>{m.status === 'done' ? '対応済み' : '受付中'}</span></li>)}</ul>
        </section>
      )}
    </>
  );
}
