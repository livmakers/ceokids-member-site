'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export const LOGO = 'https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/logo.png';

const MEMBER = [
  { label: '教室運営', items: [
    { href: '/', t: 'ホーム' },
    { href: '/board', t: '掲示板' },
    { href: '/classroom', t: '自教室の情報' },
    { href: '/schedule', t: '開催日程（3ヶ月）' },
    { href: '/reports', t: '実施報告・アンケート' },
  ]},
  { label: '学ぶ・伝える', items: [
    { href: '/courses', t: 'コース一覧' },
    { href: '/faq', t: 'Q&A回答集' },
    { href: '/marketing', t: '集客ノウハウ' },
    { href: '/knowhow', t: 'ノウハウ共有' },
    { href: '/stages', t: '子どもの発表の場' },
    { href: '/materials', t: 'SNS発信素材' },
  ]},
  { label: 'つながる', items: [
    { href: '/classrooms', t: '全国の加盟教室' },
    { href: '/contact', t: '本部へ問い合わせ' },
    { href: '/account', t: 'アカウント設定' },
  ]},
];
const ADMIN = { label: '本部管理', items: [
  { href: '/admin', t: '管理トップ' },
  { href: '/admin/classrooms', t: '教室・アカウント' },
  { href: '/admin/courses', t: 'コース' },
  { href: '/admin/broadcast', t: '一斉配信' },
  { href: '/admin/contracts', t: '契約書' },
  { href: '/admin/articles', t: 'ノウハウ記事' },
  { href: '/admin/stages', t: '発表の場' },
  { href: '/admin/materials', t: '発信素材' },
  { href: '/admin/schedules', t: '全教室の日程' },
  { href: '/admin/inquiries', t: '問い合わせ' },
]};

export default function Sidebar({ isAdmin, name, classroom }: { isAdmin: boolean; name: string; classroom?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const groups = isAdmin ? [ADMIN, ...MEMBER] : MEMBER;
  const on = (h: string) => (h === '/' || h === '/admin' ? path === h : path.startsWith(h));
  return (
    <>
      <div className="topbar">
        <img src={LOGO} alt="CEOキッズアカデミー" />
        <button onClick={() => setOpen(!open)} aria-expanded={open}>メニュー</button>
      </div>
      <aside className={`side ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        <Link href="/" className="brand">
          <img src={LOGO} alt="CEOキッズアカデミー" />
          <small>加盟教室 会員サイト</small>
        </Link>
        <nav>
          {groups.map((g) => (
            <div key={g.label}>
              <div className="navlabel">{g.label}</div>
              {g.items.map((i) => (
                <Link key={i.href} href={i.href} className={on(i.href) ? 'on' : ''}>{i.t}</Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="me">
          <b>{name}</b>
          <div>{classroom ?? (isAdmin ? '本部' : '')}{isAdmin && classroom ? '（本部権限）' : ''}</div>
          <form action="/auth/signout" method="post"><button type="submit">ログアウト</button></form>
        </div>
      </aside>
    </>
  );
}
