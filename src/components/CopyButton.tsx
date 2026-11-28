'use client';
import { useState } from 'react';
export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return <button type="button" className="btn ghost small" onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); }}>{done ? 'コピーしました' : '例文をコピー'}</button>;
}
