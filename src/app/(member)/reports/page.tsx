import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { fmtDate, REPORT_KIND } from '@/lib/format';
import { Flash, PageHead, Empty } from '@/components/ui';

export const metadata = { title: '実施報告・アンケート・感想文' };

export default async function Reports({ searchParams }: { searchParams: Promise<{ msg?: string; err?: string; k?: string; cl?: string }> }) {
  const sp = await searchParams;
  const { supabase, classroom } = await requireUser();
  let q = supabase.from('reports').select('id,kind,title,held_on,created_at,author_name,attachment_name,classroom:classrooms(id,name),course:courses(name)').order('created_at', { ascending: false }).limit(200);
  if (sp.k) q = q.eq('kind', sp.k);
  if (sp.cl === 'mine' && classroom) q = q.eq('classroom_id', classroom.id);
  const { data } = await q;
  const href = (o: Record<string, string | undefined>) => '/reports?' + new URLSearchParams(Object.entries({ k: sp.k, cl: sp.cl, ...o }).filter(([, v]) => v) as any).toString();
  return (
    <>
      <PageHead eyebrow="教室運営" title="実施報告・アンケート・感想文" lead="カリキュラムの実施報告、保護者アンケート、生徒の感想文を投稿し、全国の教室と共有できます。" />
      <Flash msg={sp.msg} err={sp.err} />
      <div className="actions" style={{ marginBottom: 12 }}>
        {Object.entries(REPORT_KIND).map(([k, t]) => <Link key={k} className="btn small" href={`/reports/new?kind=${k}`}>{t}を投稿</Link>)}
      </div>
      <div className="actions" style={{ marginBottom: 16 }}>
        <Link className={`tag ${!sp.k ? 'solid' : ''}`} href={href({ k: undefined })}>すべて</Link>
        {Object.entries(REPORT_KIND).map(([k, t]) => <Link key={k} className={`tag ${sp.k === k ? 'solid' : ''}`} href={href({ k })}>{t}</Link>)}
        {classroom && <Link className={`tag ${sp.cl === 'mine' ? 'solid' : ''}`} href={href({ cl: sp.cl === 'mine' ? undefined : 'mine' })}>自教室のみ</Link>}
      </div>
      <section className="sheet">
        <ul className="rows">
          {(data ?? []).map((r: any) => (
            <li key={r.id}>
              <span className="when">{fmtDate(r.held_on || r.created_at)}</span>
              <span className="title">
                <span className="tag muted">{REPORT_KIND[r.kind]}</span>
                <Link href={`/reports/${r.id}`}>{r.title}</Link>
                <span className="sub">{r.classroom?.name ?? '本部'}{r.course ? `｜${r.course.name}` : ''}</span>
              </span>
              <span className="muted">{r.attachment_name ? 'ファイルあり' : ''}</span>
            </li>
          ))}
        </ul>
        {!data?.length && <Empty>まだ投稿はありません。上のボタンから投稿できます。</Empty>}
      </section>
    </>
  );
}
