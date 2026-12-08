"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type Item = { href: string; label: string };

/** スマホ用のハンバーガーメニュー（960px以下で表示）。PCでは非表示。 */
export default function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // ページが変わったら閉じる（ロゴなど、メニュー以外のリンクで移動したときも）
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    // メニューを開いている間は、背景がスクロールしないようにする
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <div className="mm">
      <button
        ref={btn}
        type="button"
        className={`mm-btn${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" />
      </button>
      {open && <div className="mm-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <nav id={id} className="mm-panel" aria-label="メニュー" hidden={!open}>
        <ul>
          {items.map((n) => (
            <li key={n.href}>
              <Link href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
