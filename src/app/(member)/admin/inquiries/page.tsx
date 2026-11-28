import { requireAdmin } from '@/lib/auth';
import { fmtDateTime } from '@/lib/format';
import { PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { setInquiryStatus } from '../actions';

export const metadata = { title: '問い合わせ' };

export default async function AdminInquiries({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  let q = supabase.from('inquiries').select('*,classroom:classrooms(name),user:profiles(display_name,email)').order('created_at', { ascending: false }).limit(200);
  if (sp.s !== 'all') q = q.eq('status', sp.s === 'done' ? 'done' : 'open');
  const { data } = await q;
  return (
    <>
      <PageHead eyebrow="Admin / Inquiries" title="問い合わせ" lead="送信と同時に info@ceokidsacademy.com にもメールで届きます（返信はメールで行ってください）。" />
      <div className="actions reveal" style={{ marginBottom: 16 }}>
        <a className={`tag ${!sp.s ? 'solid' : ''}`} href="/admin/inquiries">未対応</a><a className={`tag ${sp.s === 'done' ? 'solid' : ''}`} href="?s=done">対応済み</a><a className={`tag ${sp.s === 'all' ? 'solid' : ''}`} href="?s=all">すべて</a>
      </div>
      {(data ?? []).map((i: any) => (
        <article key={i.id} className="sheet reveal">
          <p className="muted mb0">{fmtDateTime(i.created_at)}｜{i.classroom?.name ?? '教室未設定'}｜{i.user?.display_name}（<a href={`mailto:${i.user?.email}?subject=${encodeURIComponent('Re: ' + i.subject)}`}>{i.user?.email}</a>）｜{i.category}{!i.mail_sent && '｜メール未送信'}</p>
          <h3 className="mt0">{i.subject}</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{i.body}</p>
          <form action={setInquiryStatus}><input type="hidden" name="id" value={i.id} /><input type="hidden" name="status" value={i.status === 'open' ? 'done' : 'open'} /><Submit className="btn ghost small">{i.status === 'open' ? '対応済みにする' : '未対応に戻す'}</Submit></form>
        </article>
      ))}
      {!data?.length && <p className="muted">該当する問い合わせはありません。</p>}
    </>
  );
}
