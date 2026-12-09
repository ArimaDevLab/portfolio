"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Tab = { key: string; label: string; title: string; href: string; img: string; alt: string; video?: string };

// ファーストビューの大きな画面。タブで切り替え、診断だけ動画（音なし・繰り返し）
export default function HeroShowcase({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false); // 動きを減らす設定のときは動画を止める
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const tab = tabs[i];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // 画面の外に出たら止める。診断のタブに戻ったら先頭から
  useEffect(() => {
    const v = videoRef.current;
    const el = frameRef.current;
    if (!v || !el || still) return;
    let visible = true;
    const sync = () => (visible ? v.play().catch(() => {}) : v.pause());
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    io.observe(el);
    v.currentTime = 0;
    sync();
    return () => io.disconnect();
  }, [i, still]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setI(n);
    (document.getElementById(`hs-tab-${tabs[n].key}`) as HTMLElement | null)?.focus();
  };

  return (
    <div className="hs">
      <div className="hs-tabs" role="tablist" aria-label="プロダクトの画面を切り替え" onKeyDown={onKey}>
        {tabs.map((t, n) => (
          <button
            key={t.key}
            id={`hs-tab-${t.key}`}
            role="tab"
            type="button"
            aria-selected={n === i}
            aria-controls="hs-panel"
            tabIndex={n === i ? 0 : -1}
            className={n === i ? "hs-tab on" : "hs-tab"}
            onClick={() => setI(n)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="hs-win" id="hs-panel" role="tabpanel" aria-labelledby={`hs-tab-${tab.key}`} ref={frameRef}>
        <div className="hs-bar">
          <i /><i /><i />
          <span>{tab.title}</span>
          <Link href={tab.href}>詳しく見る →</Link>
        </div>
        <div className="hs-view">
          {tab.video && !still ? (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video key={tab.key} ref={videoRef} src={tab.video} poster={tab.img} muted loop playsInline autoPlay preload="metadata" aria-label={tab.alt} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={tab.key} src={tab.img} alt={tab.alt} width={1280} height={800} />
          )}
        </div>
      </div>
    </div>
  );
}
