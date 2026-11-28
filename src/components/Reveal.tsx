'use client';
import { useEffect } from 'react';
/** 画面に入った要素（.reveal）を静かにフェードイン。ページ遷移で増えた要素も自動で監視 */
export default function Reveal() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.01 });
    const scan = () => document.querySelectorAll('.reveal:not(.in):not([data-rv])').forEach((el) => { el.setAttribute('data-rv', '1'); io.observe(el); });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    // 念のため：2秒後に未表示の要素はすべて表示（印刷・スクリーンショット・古い端末対策）
    const t = setInterval(() => document.querySelectorAll('.reveal:not(.in)').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 1.5) el.classList.add('in'); }), 2000);
    return () => { io.disconnect(); mo.disconnect(); clearInterval(t); };
  }, []);
  return null;
}
