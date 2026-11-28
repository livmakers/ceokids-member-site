import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { fmtDate, fmtTime, plus3MonthsJST, todayJST } from '@/lib/format';
import { FormatTag, PageHead, Empty } from '@/components/ui';

export default async function Home() {
  const { supabase, profile, classroom } = await requireUser();
  const today = todayJST();
  const [posts, stages, mine, counts, articles] = await Promise.all([
    supabase.from('posts').select('id,title,category,pinned,created_at').order('pinned', { ascending: false }).order('created_at', { ascending: false }).limit(6),
    supabase.from('stages').select('id,title,event_date,entry_deadline,kind').gte('event_date', today).order('event_date').limit(4),
    profile.classroom_id
      ? supabase.from('schedules').select('id,title,date,start_time,format').eq('classroom_id', profile.classroom_id).gte('date', today).order('date').limit(5)
      : Promise.resolve({ data: [] as any[] }),
    supabase.from('classrooms').select('id', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('articles').select('id,title,section,updated_at').eq('published', true).order('updated_at', { ascending: false }).limit(4),
  ]);
  const { count: upcomingAll } = await supabase.from('schedules').select('id', { count: 'exact', head: true }).gte('date', today).lte('date', plus3MonthsJST());
  const needLine = !profile.line_user_id;
  return (
    <>
      <PageHead eyebrow="Home" title={classroom ? `${classroom.name}` : profile.role === 'admin' ? '本部' : 'ようこそ'} lead={`${profile.display_name ?? ''} さん、おつかれさまです。本日は ${fmtDate(today)} です。`} />
      {needLine && profile.role !== 'admin' && (
        <div className="notice warn reveal">LINEでも本部からの連絡を受け取れます。<Link href="/account">アカウント設定</Link>からLINE連携を行ってください。</div>
      )}
      <div className="figures reveal">
        <div><b>{counts.count ?? 0}</b><span>全国の加盟教室</span></div>
        <div><b>{upcomingAll ?? 0}</b><span>今後3ヶ月の開催予定（全国）</span></div>
        <div><b>{mine.data?.length ?? 0}</b><span>自教室の直近予定</span></div>
        <div><b>{stages.data?.length ?? 0}</b><span>これからの発表の場</span></div>
      </div>
      <div className="split">
        <section className="sheet reveal">
          <h2>掲示板の新着</h2>
          <ul className="rows">
            {(posts.data ?? []).map((p) => (
              <li key={p.id}>
                <span className="when">{fmtDate(p.created_at)}</span>
                <span className="title">{p.pinned && <span className="tag warn">重要</span>}<span className="tag muted">{p.category}</span><Link href={`/board/${p.id}`}>{p.title}</Link></span>
                <span />
              </li>
            ))}
          </ul>
          {!posts.data?.length && <Empty>まだ投稿はありません。</Empty>}
          <p className="right mb0"><Link href="/board">掲示板をすべて見る</Link></p>
        </section>
        <div>
          <section className="sheet reveal">
            <h2>自教室の次回開催</h2>
            {mine.data?.length ? (
              <ul className="rows">
                {mine.data.map((s: any) => (
                  <li key={s.id}><span className="when">{fmtDate(s.date)}</span><span className="title">{s.title}<span className="sub">{fmtTime(s.start_time)} <FormatTag f={s.format} /></span></span><span /></li>
                ))}
              </ul>
            ) : <Empty>今後の日程が未登録です。</Empty>}
            <p className="right mb0"><Link href="/schedule">日程を入力する</Link></p>
          </section>
          <section className="sheet reveal">
            <h2>子どもの発表の場</h2>
            {stages.data?.length ? (
              <ul className="rows">
                {stages.data.map((s) => (<li key={s.id}><span className="when">{fmtDate(s.event_date)}</span><span className="title"><Link href="/stages">{s.title}</Link></span><span /></li>))}
              </ul>
            ) : <Empty>現在、募集中の情報はありません。</Empty>}
          </section>
        </div>
      </div>
      <section className="sheet reveal">
        <h2>更新されたノウハウ</h2>
        <ul className="rows">
          {(articles.data ?? []).map((a) => (
            <li key={a.id}><span className="when">{fmtDate(a.updated_at)}</span><span className="title"><Link href={`/articles/${a.id}`}>{a.title}</Link></span><span className="tag muted">{a.section === 'marketing' ? '集客ノウハウ' : 'ノウハウ共有'}</span></li>
          ))}
        </ul>
      </section>
    </>
  );
}
