import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { fmtDateTime } from '@/lib/format';
import { PageHead } from '@/components/ui';
import Submit from '@/components/Submit';
import { addComment, deleteComment, deletePost, togglePin } from '../../actions';

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireUser();
  const { data: p } = await supabase.from('posts').select('*').eq('id', id).single();
  if (!p) notFound();
  const { data: comments } = await supabase.from('post_comments').select('*').eq('post_id', id).order('created_at');
  const isAdmin = profile.role === 'admin';
  const canDelete = isAdmin || p.author_id === profile.id;
  return (
    <>
      <p className="muted"><Link href="/board">← 掲示板に戻る</Link></p>
      <PageHead eyebrow={p.category} title={p.title} lead={`${p.author_name ?? '本部'}｜${fmtDateTime(p.created_at)}`} />
      <section className="sheet reveal"><div className="prose" style={{ whiteSpace: 'pre-wrap' }}>{p.body}</div>
        <div className="actions" style={{ marginTop: 16 }}>
          {isAdmin && <form action={togglePin}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="pinned" value={String(!p.pinned)} /><Submit className="btn ghost small">{p.pinned ? '固定を外す' : '重要として固定'}</Submit></form>}
          {canDelete && <form action={deletePost}><input type="hidden" name="id" value={p.id} /><Submit className="btn danger small" confirm="この投稿を削除しますか？">削除</Submit></form>}
        </div>
      </section>
      <section className="sheet reveal">
        <h2>返信（{comments?.length ?? 0}）</h2>
        <ul className="rows">
          {(comments ?? []).map((c: any) => (
            <li key={c.id}>
              <span className="when">{fmtDateTime(c.created_at)}</span>
              <span className="title" style={{ whiteSpace: 'pre-wrap', fontWeight: 400 }}><b>{c.author_name ?? ''}</b><br />{c.body}</span>
              {(isAdmin || c.author_id === profile.id) ? <form action={deleteComment}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="post_id" value={p.id} /><Submit className="btn danger small" confirm="削除しますか？">削除</Submit></form> : <span />}
            </li>
          ))}
        </ul>
        <form action={addComment} className="stack" style={{ marginTop: 16 }}>
          <input type="hidden" name="post_id" value={p.id} />
          <div className="field"><label>返信する</label><textarea name="body" required style={{ minHeight: 90 }} /></div>
          <div><Submit>返信を送る</Submit></div>
        </form>
      </section>
    </>
  );
}
