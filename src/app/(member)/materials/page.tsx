import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { fmtDate, MATERIAL_KIND } from '@/lib/format';
import { PageHead, Empty } from '@/components/ui';
import CopyButton from '@/components/CopyButton';

export const metadata = { title: 'SNS発信素材' };

export default async function MaterialsPage({ searchParams }: { searchParams: Promise<{ k?: string }> }) {
  const { k } = await searchParams;
  const { supabase } = await requireUser();
  let q = supabase.from('materials').select('*').order('published_on', { ascending: false });
  if (k) q = q.eq('kind', k);
  const { data } = await q;
  return (
    <>
      <PageHead eyebrow="Materials" title="SNS発信素材" lead="ビジネスコンテストの結果やメディア掲載など、各教室のSNSで発信できる公式素材です。画像・資料をダウンロードし、投稿例文をコピーしてお使いください。" />
      <div className="actions reveal" style={{ marginBottom: 16 }}>
        <Link className={`tag ${!k ? 'solid' : ''}`} href="/materials">すべて</Link>
        {Object.entries(MATERIAL_KIND).map(([key, label]) => <Link key={key} className={`tag ${k === key ? 'solid' : ''}`} href={`/materials?k=${key}`}>{label}</Link>)}
      </div>
      <section className="sheet reveal">
        <ul className="rows">
          {(data ?? []).map((m) => (
            <li key={m.id}>
              <span className="when">{fmtDate(m.published_on)}</span>
              <span className="title"><span className="tag muted">{MATERIAL_KIND[m.kind]}</span>{m.title}
                <span className="sub">{m.description}</span>
                {m.caption && <details className="fold"><summary>投稿例文</summary><p style={{ whiteSpace: 'pre-wrap' }}>{m.caption}</p><CopyButton text={m.caption} /></details>}
              </span>
              <span className="actions">
                {m.file_path && <a className="btn accent small" href={`/files?b=materials&p=${encodeURIComponent(m.file_path)}&n=${encodeURIComponent(m.file_name || 'file')}`}>ダウンロード</a>}
                {m.external_url && <a className="btn ghost small" href={m.external_url} target="_blank" rel="noreferrer">元ページ</a>}
              </span>
            </li>
          ))}
        </ul>
        {!data?.length && <Empty>素材は準備中です。</Empty>}
        <p className="muted">※生徒の顔写真・氏名を含む素材は、各ご家庭の掲載同意の範囲でご利用ください。</p>
      </section>
    </>
  );
}
