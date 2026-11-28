import 'server-only';
import crypto from 'crypto';

const API = 'https://api.line.me/v2/bot/message';

/** LINE一斉配信（multicast：1回500人まで） */
export async function sendLineMulticast(userIds: string[], text: string) {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return { sent: 0, error: 'LINE_CHANNEL_ACCESS_TOKEN が未設定です' };
  let sent = 0; const errors: string[] = [];
  const body = text.length > 5000 ? text.slice(0, 4990) + '…' : text;
  for (let i = 0; i < userIds.length; i += 500) {
    const chunk = userIds.slice(i, i + 500);
    const res = await fetch(`${API}/multicast`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: chunk, messages: [{ type: 'text', text: body }] }),
    });
    if (res.ok) sent += chunk.length; else errors.push(`LINE ${res.status}: ${await res.text()}`);
  }
  return { sent, error: errors.join('\n') || undefined };
}

export async function replyLine(replyToken: string, text: string) {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return;
  await fetch(`${API}/reply`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ replyToken, messages: [{ type: 'text', text }] }),
  });
}

export function verifyLineSignature(rawBody: string, signature: string | null) {
  const secret = process.env.LINE_CHANNEL_SECRET;
  if (!secret || !signature) return false;
  const hash = crypto.createHmac('sha256', secret).update(rawBody).digest('base64');
  const a = Buffer.from(hash); const b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
