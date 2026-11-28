import 'server-only';

type Mail = { to: string | string[]; subject: string; text: string; replyTo?: string };

/** Resend でメール送信（RESEND_API_KEY 未設定なら送らずに false を返す） */
export async function sendMail(m: Mail): Promise<{ ok: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, error: 'RESEND_API_KEY が未設定です' };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.MAIL_FROM, to: Array.isArray(m.to) ? m.to : [m.to],
      subject: m.subject, text: m.text, reply_to: m.replyTo,
    }),
  });
  if (!res.ok) return { ok: false, error: `メール送信失敗 ${res.status}: ${await res.text()}` };
  return { ok: true };
}

/** 一斉配信：宛先ごとに個別送信（他の教室のアドレスが見えないように）。100件ずつバッチ送信 */
export async function sendBulkMail(to: string[], subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: 0, error: 'RESEND_API_KEY が未設定です' };
  let sent = 0; const errors: string[] = [];
  for (let i = 0; i < to.length; i += 100) {
    const chunk = to.slice(i, i + 100);
    const res = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(chunk.map((addr) => ({ from: process.env.MAIL_FROM, to: [addr], subject, text }))),
    });
    if (res.ok) sent += chunk.length; else errors.push(`メール ${res.status}: ${await res.text()}`);
  }
  return { sent, error: errors.join('\n') || undefined };
}
