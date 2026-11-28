import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'CEOキッズアカデミー 加盟教室会員サイト', template: '%s｜CEOキッズアカデミー 会員サイト' },
  description: 'CEOキッズアカデミー加盟教室専用の会員サイト',
  robots: { index: false, follow: false },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '株式会社CEOキッズアカデミー',
  url: 'https://ceokidsacademy.com/',
  logo: 'https://ceokidsacademy.com/wp-content/themes/ceokidsacademy/img/logo.png',
  email: 'info@ceokidsacademy.com',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Shippori+Mincho:wght@500;600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
