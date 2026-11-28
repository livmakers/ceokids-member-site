import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { fmtDateTime } from '@/lib/format';
import { Flash, PageHead, Empty } from '@/components/ui';
import Submit from '@/components/Submit';
import { createPost } from '../actions';

export const metadata = { title: '掲示板' };
const CATS = ['お知らせ', '重要連絡', 'イベント', '共有・相談', 'その他'];

export default async function Board({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; c?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile } = await requireUser();
  let q = supabase.from('posts').select('id,title,category,pinned,created_at,author_name,post_comments(count)')
    .order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(100);
  if (sp.c) q = q.eq('category', sp.c);
  const { data: posts } = await q;
  return (
    <>
      <PageHead eyebrow="Board" title="掲示板" lead="本部からの連絡事項と、教室同士の情報共有の場です。" />
      <Flash msg={sp.msg} err={sp.err} />
      <div className="actions reveal" style={{ marginBottom: 16 }}>
        <Link className={`tag ${!sp.c ? 'solid' : ''}`} href="/board">すべて</Link>
        {CATS.map((c) => <Link key={c} className={`tag ${sp.c === c ? 'solid' : ''}`} href={`/board?c=${encodeURIComponent(c)}`}>{c}</Link>)}
      </div>
      <section className="sheet reveal">
        <ul className="rows">
          {(posts ?? []).map((p: any) => (
            <li key={p.id}>
              <span className="when">{fmtDateTime(p.created_at)}</span>
              <span className="title">
                {p.pinned && <span className="tag warn">重要</span>}<span className="tag muted">{p.category}</span>
                <Link href={`/board/${p.id}`}>{p.title}</Link>
                <span className="sub">{p.author_name ?? '本部'}</span>
              </span>
              <span className="muted">返信 {p.post_comments?.[0]?.count ?? 0}</span>
            </li>
          ))}
        </ul>
        {!posts?.length && <Empty>投稿はまだありません。</Empty>}
      </section>
      <section className="sheet reveal">
        <h2>新しく投稿する</h2>
        <form action={createPost} className="stack">
          <div className="grid2">
            <div className="field"><label>種別</label><select name="category">{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div className="field"><label>件名</label><input type="text" name="title" required maxLength={120} /></div>
          </div>
          <div className="field"><label>本文</label><textarea name="body" required /></div>
          {profile.role === 'admin' && <label className="choices"><label><input type="checkbox" name="pinned" /> 重要として一番上に固定する</label></label>}
          <div className="actions"><Submit>投稿する</Submit><span className="muted">一斉にメール・LINEでも知らせたい場合は、本部の「一斉配信」をご利用ください。</span></div>
        </form>
      </section>
    </>
  );
}
