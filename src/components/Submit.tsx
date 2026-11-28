'use client';
import { useFormStatus } from 'react-dom';
export default function Submit({ children, className = 'btn', confirm }: { children: React.ReactNode; className?: string; confirm?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending}
      onClick={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}>
      {pending ? '処理中…' : children}
    </button>
  );
}
