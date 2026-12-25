"use client";
import { useEffect, useState } from "react";

const STORE = "https://chromewebstore.google.com/detail/trend-watcher/kjhgnigmgpafhicbkoeffjhanlicbbgd";
const KEY = "ahill-trend-promo-closed";

// 右下に出す小さなカード。10秒たつか少し読み進めたら出し、×で閉じたら二度と出さない。スマホでは出さない（CSS）。
export default function TrendPromo({ users }: { users: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem(KEY)) return; } catch {}
    let done = false;
    const open = () => { if (!done) { done = true; setShow(true); } };
    const t = setTimeout(open, 10000);
    const onScroll = () => { if (window.scrollY > 900) open(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    // 画面を撮るときだけ、すぐ出す（?promo=1）
    if (new URLSearchParams(location.search).get("promo") === "1") open();
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);
  if (!show) return null;
  const close = () => { setShow(false); try { localStorage.setItem(KEY, "1"); } catch {} };
  return (
    <aside className="tp-card" aria-label="Chrome拡張機能のお知らせ">
      <a className="tp-ico" href={STORE} target="_blank" rel="noopener noreferrer" aria-hidden tabIndex={-1}>
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 18l5-6 4 3 7-9" /><path d="M15 6h5v5" /></svg>
      </a>
      <a className="tp-body" href={STORE} target="_blank" rel="noopener noreferrer">
        <span className="tp-pill">1週間で約{users}人が利用中</span>
        <span className="tp-sub">Chrome拡張機能（自作・公開中）</span>
        <b className="tp-title">Trend Watcher を見る →</b>
      </a>
      <button className="tp-x" onClick={close} aria-label="閉じる">×</button>
    </aside>
  );
}
