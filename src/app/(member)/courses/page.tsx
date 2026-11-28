import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { PageHead, Empty } from '@/components/ui';

export const metadata = { title: 'コース一覧' };

export default async function CoursesPage() {
  const { supabase, profile } = await requireUser();
  const { data } = await supabase.from('courses')
    .select('id,code,name,target,description,url,image_url,classroom_courses(classroom:classrooms(id,name,is_active))').order('sort');
  return (
    <>
      <PageHead eyebrow="学ぶ・伝える" title="コース一覧" lead="CEOキッズアカデミーの全コースと、開講している教室です。内容は公式サイトのコース一覧と同じです。" />
      {profile.role === 'admin' && <p><Link className="btn ghost small" href="/admin/courses">コースを追加・編集する（本部）</Link></p>}
      <div className="cards">
        {(data ?? []).map((c: any) => {
          const rooms = (c.classroom_courses ?? []).map((x: any) => x.classroom).filter((r: any) => r?.is_active);
          return (
            <article key={c.id} className="card">
              {c.image_url ? <img src={c.image_url} alt="" loading="lazy" /> : <div className="ph" />}
              <div className="body">
                {c.target && <span className="tag">{c.target}</span>}
                <h2>{c.name}</h2>
                {c.description && <p>{c.description}</p>}
                <p className="muted small">開講教室 {rooms.length}教室</p>
                {rooms.length > 0 && (
                  <details><summary>開講している教室を見る</summary>
                    <p className="small">{rooms.map((r: any) => <Link key={r.id} className="tag muted" href={`/classrooms?id=${r.id}`}>{r.name}</Link>)}</p>
                  </details>
                )}
                {c.url && <p className="mb0"><a href={c.url} target="_blank" rel="noreferrer">公式サイトで詳しく見る</a></p>}
              </div>
            </article>
          );
        })}
      </div>
      {!data?.length && <Empty>コースは準備中です。</Empty>}
    </>
  );
}
