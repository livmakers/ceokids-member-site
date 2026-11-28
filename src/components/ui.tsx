import { FORMAT_LABEL } from '@/lib/format';

export function FormatTag({ f }: { f?: string | null }) {
  if (!f) return null;
  return <span className={`tag ${f}`}>{FORMAT_LABEL[f] ?? f}</span>;
}

export function PageHead({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header className="pagehead">
      <div>
        {/[^\x00-\x7F]/.test(eyebrow) && <div className="crumb">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
      {children && <div>{children}</div>}
    </header>
  );
}

export function Flash({ msg, err }: { msg?: string; err?: string }) {
  if (err) return <div className="notice error">{err}</div>;
  if (msg) return <div className="notice">{msg}</div>;
  return null;
}

export function FormatChoice({ name = 'format', value = 'offline', inherit = false }: { name?: string; value?: string; inherit?: boolean }) {
  return (
    <div className="field">
      <span>授業形式</span>
      <div className="choices">
        {inherit && <label><input type="radio" name={name} value="inherit" defaultChecked /> 選んだ授業の設定に合わせる</label>}
        {(['offline', 'online', 'both'] as const).map((f) => (
          <label key={f}><input type="radio" name={name} value={f} defaultChecked={!inherit && value === f} required /> {FORMAT_LABEL[f]}</label>
        ))}
      </div>
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="muted">{children}</p>;
}
