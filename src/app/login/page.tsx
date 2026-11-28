import LoginForm from './LoginForm';
import { LOGO } from '@/components/Sidebar';

export const metadata = { title: 'ログイン' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="login">
      <section className="visual">
        <img src={LOGO} alt="CEOキッズアカデミー" />
        <div>
          <h1>全国の教室で、<br /><em>未来の起業家</em>を育てる。</h1>
          <p>本部からの連絡、集客ノウハウ、発信素材、開催日程。加盟教室の運営に必要な情報をひとつの場所に。</p>
        </div>
        <div className="facts"><div>加盟教室専用サイト</div><div>運営：株式会社CEOキッズアカデミー 本部</div></div>
      </section>
      <section className="panel"><div><LoginForm next={next} /><p className="muted" style={{ marginTop: 24 }}>アカウントは本部が発行します。お困りの際は info@ceokidsacademy.com までご連絡ください。</p></div></section>
    </main>
  );
}
