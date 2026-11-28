import Sidebar from '@/components/Sidebar';
import Reveal from '@/components/Reveal';
import { requireUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const { profile, classroom } = await requireUser();
  return (
    <div className="shell">
      <Sidebar isAdmin={profile.role === 'admin'} name={profile.display_name || profile.email || ''} classroom={classroom?.name} />
      <main className="main">{children}</main>
      <Reveal />
    </div>
  );
}
