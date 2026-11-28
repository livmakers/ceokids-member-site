import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { fmtDate, fmtDateTime, REPORT_KIND } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import { deleteReport } from '../../actions';

export default async function ReportPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string }> }) {
  const { id } = await params; const sp = await searchParams;
  const { supabase, profile } = await requireUser();
  const { data: r } = await supabase.from('reports').select('*,classroom:classrooms(name),course:courses(name)').eq('id', id).single();
  if (!r) notFound();
  return (
    <>
      <p className="muted"><Link href="/reports">← 一覧に戻る</Link></p>
      <PageHead eyebrow={REPORT_KIND[r.kind]} title={r.title} lead={`${r.classroom?.name ?? '本部'}${r.course ? '｜' + r.course.name : ''}${r.held_on ? '｜' + fmtDate(r.held_on) : ''}`} />
      <Flash msg={sp.msg} />
      <article className="sheet">
        {r.body && <p style={{ whiteSpace: 'pre-wrap' }}>{r.body}</p>}
        {r.attachment_path && <p><a className="btn accent" href={`/files?b=reports&p=${encodeURIComponent(r.attachment_path)}&n=${encodeURIComponent(r.attachment_name || 'file')}`}>ファイルをダウンロード：{r.attachment_name}</a></p>}
        <p className="muted small mb0">投稿：{r.author_name ?? ''}　{fmtDateTime(r.created_at)}</p>
      </article>
      {(r.author_id === profile.id || profile.role === 'admin') && (
        <form action={deleteReport}><input type="hidden" name="id" value={r.id} /><button className="btn ghost small">この投稿を削除</button></form>
      )}
    </>
  );
}
