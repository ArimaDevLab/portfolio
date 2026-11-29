import Link from "next/link";

export type BA = { slug: string; name: string; kind: string; before: string; after: string; metric?: string; win?: string };

// 種類ごとの色（kind の文字で決める）
const KINDS: { key: string; label: string; match: RegExp }[] = [
  { key: "check", label: "診断ツール", match: /診断/ },
  { key: "plugin", label: "プラグイン", match: /プラグイン/ },
  { key: "free", label: "無料サンプルJS", match: /無料/ },
  { key: "js", label: "カスタマイズJS", match: /JS/ },
];
const kindKey = (k: string) => KINDS.find((x) => x.match.test(k))?.key ?? "plugin";

// プロダクトごとのアイコン（線画）
const ICONS: Record<string, React.ReactNode> = {
  "kintone-check": (<><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></>),
  "address-cleaner": (<><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>),
  "kintone-business-days": (<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M8.5 14h2M13.5 14h2M8.5 17h2" /></>),
  "pdf-compare-viewer": (<><rect x="3.5" y="5" width="8" height="14" rx="1.5" /><rect x="12.5" y="5" width="8" height="14" rx="1.5" /><path d="M6 9h3M6 12h3M15 9h3M15 12h3" /></>),
  "kintone-cross-search": (<><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.6-4.6" /></>),
  "similar-records": (<><rect x="3.5" y="5" width="10" height="13" rx="1.5" /><path d="M6 9h5M6 12h4" /><rect x="10.5" y="8" width="10" height="11" rx="1.5" fill="#fff" /><path d="M13 12h5M13 15h3" /></>),
  "record-expiry": (<><circle cx="12" cy="13" r="7.5" /><path d="M12 9v4l2.5 2M9.5 3h5" /></>),
  "kintone-redact": (<><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M8 8h8" /><rect x="8" y="11" width="8" height="3" rx="0.5" fill="currentColor" /><path d="M8 17h5" /></>),
};

// タイルの大きさと見せ方。書いていないものは小さいタイル
type Look = { size: "hero" | "metric" | "zero" | "wide" | "small"; tone?: "mint" | "lilac"; shot?: string; big?: string; unit?: string; lines?: string[] };
const LOOKS: Record<string, Look> = {
  "kintone-check": { size: "hero", shot: "/works/kintone-check-summary.png", lines: ["全アプリを", "一括チェック"] },
  "address-cleaner": { size: "metric" },
  "pdf-compare-viewer": { size: "zero", big: "0", unit: "回のダウンロード" },
  "kintone-business-days": { size: "small", tone: "mint" },
  "kintone-cross-search": { size: "small", tone: "lilac" },
  "kintone-redact": { size: "wide" },
};
// 並び順（大きいタイルが組み合わさるように）
const ORDER = ["kintone-check", "address-cleaner", "pdf-compare-viewer", "similar-records", "kintone-business-days", "record-expiry", "kintone-cross-search", "kintone-redact"];

/** 手作業（BEFORE）が、プロダクトでどう変わるか（AFTER）を、大小のタイルで並べる */
export default function BeforeAfter({ items }: { items: BA[] }) {
  const used = KINDS.filter((k) => items.some((x) => kindKey(x.kind) === k.key));
  const rank = (slug: string) => { const i = ORDER.indexOf(slug); return i < 0 ? 99 : i; };
  const sorted = [...items].sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <>
      <p className="ba-legend" data-reveal>
        <span>種類</span>
        {used.map((k) => <span key={k.key} className={`ba-chip k-${k.key}`}>{k.label}</span>)}
      </p>
      <ul className="bt-grid">
        {sorted.map((x, i) => {
          const k = kindKey(x.kind);
          const look = LOOKS[x.slug] ?? { size: "small" as const };
          const [amount, time] = x.metric?.split("|") ?? [];
          const showBefore = look.size !== "small";
          return (
            <li key={x.slug} className={`bt bt-${look.size}${look.tone ? ` bt-${look.tone}` : ""}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/works/${x.slug}`} className="bt-link">
                <span className="bt-head">
                  <span className="bt-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[x.slug] ?? ICONS["address-cleaner"]}</svg></span>
                  <span className={`ba-chip k-${k}`}>{x.kind}</span>
                  <span className="bt-name">{x.name}</span>
                </span>
                {showBefore && <span className="bt-before"><span className="sr">いままで：</span>{x.before}</span>}
                {look.size === "metric" && amount ? (
                  <span className="bt-metric">
                    <b>{amount}</b><i aria-hidden="true">→</i><b>{time}</b>
                    <small>テスト用kintoneでの実測</small>
                  </span>
                ) : look.size === "zero" && look.big ? (
                  <span className="bt-zero"><b>{look.big}</b><span>{look.unit}</span></span>
                ) : (
                  <span className="bt-win">{look.lines ? look.lines.map((l) => <span key={l} className="bt-line">{l}</span>) : (x.win ?? x.after)}</span>
                )}
                {look.size !== "small" && <span className="bt-after">{x.after}</span>}
                {look.shot && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="bt-shot" src={look.shot} alt="" loading="lazy" />
                )}
                <span className="bt-more" aria-hidden="true">→</span>
              </Link>
            </li>
          );
        })}
        <li className="bt bt-cta" data-reveal style={{ "--i": sorted.length } as React.CSSProperties}>
          <Link href="/contact" className="bt-link">
            <span className="bt-cta-text">あなたの職場の手作業も、<br />こう変えられるかもしれません</span>
            <span className="bt-cta-btn">無料で相談する →</span>
          </Link>
        </li>
      </ul>
    </>
  );
}
