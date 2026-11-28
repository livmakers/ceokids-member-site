import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { fmtDate, SECTION_LABEL } from '@/lib/format';
import { Flash, PageHead } from '@/components/ui';
import ArticleForm from './ArticleForm';

export const metadata = { title: 'ノウハウ記事' };

export default async function AdminArticles({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; section?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from('articles').select('id,title,section,category,published,updated_at').order('section').order('sort');
  return (
    <>
      <PageHead eyebrow="Admin / Articles" title="ノウハウ記事" lead="「集客ノウハウ」「ノウハウ共有」ページの記事を作成・更新します。" />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal table-wrap">
        <table className="data"><thead><tr><th>掲載先</th><th>分類</th><th>タイトル</th><th>状態</th><th>更新</th></tr></thead>
          <tbody>{(data ?? []).map((a) => (
            <tr key={a.id}><td>{SECTION_LABEL[a.section]}</td><td>{a.category}</td><td><Link href={`/admin/articles/${a.id}`}>{a.title}</Link></td><td>{a.published ? '公開' : <span className="tag muted">下書き</span>}</td><td>{fmtDate(a.updated_at)}</td></tr>))}</tbody>
        </table>
      </section>
      <section className="sheet reveal"><h2>新しい記事</h2><ArticleForm section={sp.section} /></section>
    </>
  );
}
