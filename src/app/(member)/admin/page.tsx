import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { fmtDateTime, todayJST } from '@/lib/format';
import { PageHead } from '@/components/ui';

export const metadata = { title: '本部管理' };

export default async function AdminHome() {
  const { supabase } = await requireAdmin();
  const [c, m, lineLinked, open, contracts, sched] = await Promise.all([
    supabase.from('classrooms').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'member'),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'member').not('line_user_id', 'is', null),
    supabase.from('inquiries').select('id,subject,created_at,classroom:classrooms(name)').eq('status', 'open').order('created_at', { ascending: false }).limit(8),
    supabase.from('contracts').select('id', { count: 'exact', head: true }),
    supabase.from('schedules').select('classroom_id').gte('date', todayJST()),
  ]);
  const activeRooms = new Set((sched.data ?? []).map((s) => s.classroom_id)).size;
  const checks = [
    ['メール送信（Resend）', !!process.env.RESEND_API_KEY],
    ['LINE配信（Messaging API）', !!process.env.LINE_CHANNEL_ACCESS_TOKEN && !!process.env.LINE_CHANNEL_SECRET],
    ['管理用の鍵（Service Role）', !!process.env.SUPABASE_SERVICE_ROLE_KEY],
  ] as const;
  return (
    <>
      <PageHead eyebrow="Admin" title="本部管理" lead="教室・アカウント、コース、一斉配信、契約書、コンテンツを管理します。" />
      <div className="figures reveal">
        <div><b>{c.count ?? 0}</b><span>登録教室</span></div>
        <div><b>{m.count ?? 0}</b><span>教室アカウント</span></div>
        <div><b>{lineLinked.count ?? 0}</b><span>LINE連携済み</span></div>
        <div><b>{activeRooms}</b><span>日程入力済みの教室</span></div>
      </div>
      <div className="split">
        <section className="sheet reveal">
          <h2>未対応の問い合わせ</h2>
          <ul className="rows">{(open.data ?? []).map((i: any) => <li key={i.id}><span className="when">{fmtDateTime(i.created_at)}</span><span className="title"><Link href="/admin/inquiries">{i.subject}</Link><span className="sub">{i.classroom?.name}</span></span><span /></li>)}</ul>
          {!open.data?.length && <p className="muted">未対応はありません。</p>}
        </section>
        <section className="sheet reveal">
          <h2>接続設定の状態</h2>
          <ul className="rows">{checks.map(([l, ok]) => <li key={l}><span className="when">{ok ? <span className="tag solid">設定済み</span> : <span className="tag warn">未設定</span>}</span><span className="title">{l}</span><span /></li>)}</ul>
          <p className="muted">未設定の項目は、公開先（Vercel）の環境変数に鍵を登録すると有効になります。契約書 {contracts.count ?? 0} 件保管中。</p>
        </section>
      </div>
    </>
  );
}
