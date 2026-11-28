import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { Flash, PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import ArticleForm from '../ArticleForm';
import { deleteArticle } from '../../actions';

export default async function EditArticle({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; err?: string }> }) {
  const { id } = await params; const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: a } = await supabase.from('articles').select('*').eq('id', id).single();
  if (!a) notFound();
  return (
    <>
      <p className="muted"><Link href="/admin/articles">← 記事一覧</Link>　<Link href={`/articles/${id}`}>会員画面で確認</Link></p>
      <PageHead eyebrow="Admin / Article" title={a.title} />
      <Flash msg={sp.msg} err={sp.err} />
      <section className="sheet reveal"><ArticleForm a={a} /></section>
      <form action={deleteArticle}><input type="hidden" name="id" value={id} /><Submit className="btn danger small" confirm="この記事を削除します。元に戻せません。よろしいですか？">記事を削除</Submit></form>
    </>
  );
}
