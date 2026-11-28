'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/browser';

/** ブラウザから直接ファイル置き場へアップロード（大きなファイルも可）。完了後、隠し項目にパスを入れる */
export default function Upload({ bucket, folder, name = 'file_path', nameField = 'file_name', current }: { bucket: string; folder: string; name?: string; nameField?: string; current?: string | null }) {
  const [path, setPath] = useState<string>('');
  const [fname, setFname] = useState<string>('');
  const [state, setState] = useState<string>('');
  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setState('アップロード中…');
    const ext = f.name.includes('.') ? f.name.split('.').pop() : 'bin';
    const p = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await createClient().storage.from(bucket).upload(p, f, { contentType: f.type || undefined });
    if (error) { setState('失敗：' + error.message); return; }
    setPath(p); setFname(f.name); setState('アップロード完了：' + f.name);
  }
  return (
    <div className="field">
      <input type="file" onChange={onChange} />
      <input type="hidden" name={name} value={path} />
      <input type="hidden" name={nameField} value={fname} />
      <small>{state || (current ? `登録済み：${current}（差し替える場合のみ選択）` : '最大50MB程度まで')}</small>
    </div>
  );
}
