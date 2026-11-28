import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { fmtDate, SECTION_LABEL } from '@/lib/format';
import { PageHead } from '@/components/ui';
import Md from '@/components/Md';

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireUser();
  const { data: a } = await supabase.from('articles').select('*').eq('id', id).single();
  if (!a) notFound();
  const listHref = a.section === 'marketing' ? '/marketing' : '/knowhow';
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, dateModified: a.updated_at, datePublished: a.created_at, publisher: { '@type': 'Organization', name: '株式会社CEOキッズアカデミー' } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="muted"><Link href={listHref}>← {SECTION_LABEL[a.section]}に戻る</Link></p>
      <PageHead eyebrow={a.category || SECTION_LABEL[a.section]} title={a.title} lead={`更新 ${fmtDate(a.updated_at)}`} />
      <article className="sheet reveal">
        {a.summary && <p className="muted">{a.summary}</p>}
        <Md>{a.body}</Md>
        {a.attachment_path && <p><a className="btn accent" href={`/files?b=articles&p=${encodeURIComponent(a.attachment_path)}&n=${encodeURIComponent(a.attachment_name || 'file')}`}>資料をダウンロード：{a.attachment_name}</a></p>}
      </article>
      {profile.role === 'admin' && <p><Link className="btn ghost small" href={`/admin/articles/${a.id}`}>この記事を編集（本部）</Link></p>}
    </>
  );
}
