import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { fmtDate } from '@/lib/format';
import { PageHead, Empty } from '@/components/ui';

export default async function ArticleList({ section, eyebrow, title, lead }: { section: 'marketing' | 'knowhow'; eyebrow: string; title: string; lead: string }) {
  const { supabase, profile } = await requireUser();
  const { data } = await supabase.from('articles').select('id,title,summary,category,updated_at,published').eq('section', section).order('sort').order('updated_at', { ascending: false });
  const groups = new Map<string, any[]>();
  (data ?? []).forEach((a) => { const k = a.category || 'その他'; groups.set(k, [...(groups.get(k) ?? []), a]); });
  return (
    <>
      <PageHead eyebrow={eyebrow} title={title} lead={lead} />
      {profile.role === 'admin' && <p className="reveal"><Link className="btn ghost small" href={`/admin/articles?section=${section}`}>記事を追加・編集する（本部）</Link></p>}
      {groups.has('悩みから探す') && (
        <section className="sheet">
          <h2>悩みから探す</h2>
          <p className="muted small">今いちばん困っていることを選ぶと、原因・解決の手順・チェックリストが読めます。</p>
          <div className="problems">
            {groups.get('悩みから探す')!.map((a) => (
              <Link key={a.id} href={`/articles/${a.id}`}><strong>{a.title}</strong><span>{a.summary}</span></Link>
            ))}
          </div>
        </section>
      )}
      {[...groups.entries()].filter(([cat]) => cat !== '悩みから探す').map(([cat, list]) => (
        <section key={cat} className="sheet reveal">
          <h2>{cat}</h2>
          <ol className="toc">
            {list.map((a) => (
              <li key={a.id}><div><Link href={`/articles/${a.id}`}>{a.title}</Link>{!a.published && <span className="tag muted">非公開</span>}<p>{a.summary}</p><p className="muted">更新 {fmtDate(a.updated_at)}</p></div></li>
            ))}
          </ol>
        </section>
      ))}
      {!data?.length && <Empty>記事は準備中です。</Empty>}
    </>
  );
}
