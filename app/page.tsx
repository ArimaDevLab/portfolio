import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import HeroShowcase from "@/components/HeroShowcase";
import RevealObserver from "@/components/RevealObserver";
import TechMarquee from "@/components/TechMarquee";
import { fmtDate, getNews, KIND_LABEL } from "@/lib/news";
import { getWork, getWorks } from "@/lib/works";
import { site } from "@/site.config";
import TrendPromo from "@/components/TrendPromo";
import "./home.css";

// 掲載（窓の杜など）の名前：「〜（英語名）」の括弧の中を短い名前に。「（無料）」のような添え書きは名前にしない
const shortName = (title: string) =>
  title.match(/（(?!無料）)([^）]+)）\s*$/)?.[1] ?? title.replace(/（無料）\s*$/, "");


// 3つの約束のイラスト（オリジナルの線画）。stroke は currentColor、強調だけ .acc
const TRUST_ICONS: Record<string, React.ReactNode> = {
  // 読み取り専用：書類を虫めがねで見る
  "01": (
    <>
      <rect x="10" y="6" width="32" height="44" rx="4" />
      <path d="M17 17h18M17 25h18M17 33h8" />
      <circle className="acc" cx="42" cy="38" r="10" />
      <path className="acc" d="m49.5 45.5 9 9" />
    </>
  ),
  // 外には出さない：パソコンの中に鍵
  "02": (
    <>
      <rect x="8" y="9" width="48" height="35" rx="4" />
      <path d="M24 55h16M32 44v11" />
      <rect x="24" y="24" width="16" height="12" rx="2" />
      <path d="M27 24v-3a5 5 0 0 1 10 0v3" />
      <circle className="acc fill" cx="32" cy="30" r="1.6" />
    </>
  ),
  // ひとりで最後まで：スタートからゴールの旗まで
  "03": (
    <>
      <circle cx="10" cy="54" r="4.5" />
      <path d="M15 53C34 53 14 41 32 41c14 0 4-11 16-11" strokeDasharray="3 4.5" />
      <path d="M48 31V5" />
      <path className="acc" d="M48 5h14l-5 8 5 8H48" />
    </>
  ),
};

export default function Home() {
  const h = site.home;
  const news = getNews().slice(0, 3);

  const pressed = getWorks()
    .filter((w) => w.press)
    .sort((a, b) => Number(!!b.press?.headline) - Number(!!a.press?.headline));
  const SHOW = 8;


  // 料金の目安は、料金ページと同じ設定から取る
  const plan = site.pricing.plans[0];
  const addr = site.pricing.products.find((p) => p.key === "address-cleaner");
  const prices = [
    { tag: "診断", name: plan.name, price: plan.price, unit: "", was: plan.was, note: plan.priceNote },
    addr && { tag: "プラグイン", name: "住所クリーナー", price: "3,000円〜", unit: "/ 月", note: addr.badge ?? "", href: addr.href },
    { tag: "無料版あり", name: "自動採番プラグイン", price: "15,000円", unit: "（税込）", note: "有料版は買い切り・1 Kintoneドメイン。無料版があります", href: "/works/kintone-auto-numbering" },
    { tag: "無料版あり", name: "条件で色付けプラグイン", price: "9,800円", unit: "（税込）", note: "有料版は買い切り・1 Kintoneドメイン。無料版があります", href: "/works/kintone-list-highlight" },
  ].filter(Boolean) as { tag: string; name: string; price: string; unit: string; was?: string; note: string; href?: string }[];

  // 料金カードの差し色（ロゴの4色）
  const TONE: Record<string, string> = { 診断: "#1f6fb8", プラグイン: "#6fa8dc", 無料版あり: "#0b3f68" };

  return (
    <main className="hm">
      <RevealObserver />
      <TrendPromo users={78} />

      {/* ファーストビュー：中央に見出し、すぐ下に大きな画面 */}
      <section className="hm-hero">
        <div className="hm-wrap hm-hero-text">
          <Link href={site.hero.notice.href} className="hm-notice">
            <b>{site.hero.notice.label}</b>
            {site.hero.notice.text} →
          </Link>
          <h1>
            {site.hero.headline[0]}
            <br className="hm-br" />
            {site.hero.headline[1]}
          </h1>
          <p className="hm-lead">大きな開発会社に頼むほどでもない、細かな業務の悩みを、お手頃価格で。</p>
          <div className="hm-cta">
            <Link className="hm-btn" href="/contact">無料で相談する</Link>
            <Link className="hm-btn2" href="/pricing">料金の目安を見る</Link>
          </div>
        </div>
        <div className="hm-stage">
          <HeroShowcase tabs={h.showcase} />
        </div>
      </section>

      {/* 掲載（取引先ロゴの帯の代わり） */}
      {pressed.length > 0 && (
        <section className="hm-press">
          <div className="hm-wrap hm-press-in">
            <b>窓の杜で紹介されました</b>
            <ul>
              {pressed.slice(0, SHOW).map((w) => (
                <li key={w.slug}>
                  <Link href={`/works/${w.slug}`} className="hm-chip">{shortName(w.title)}</Link>
                </li>
              ))}
              {pressed.length > SHOW && <li className="hm-more">ほか {pressed.length - SHOW} 件</li>}
            </ul>
            <Link href="/news" className="hm-ulink">お知らせを見る →</Link>
          </div>
        </section>
      )}

      {/* 自作・公開中の実績（Chrome拡張） */}
      <section className="hm-own">
        <div className="hm-wrap hm-own-in">
          <span className="hm-own-tag">自作・公開中</span>
          <span className="hm-own-main"><b>Chrome拡張 Trend Watcher</b><em>1週間で約78人が利用中</em></span>
          <span className="hm-own-links">
            <a href="https://chromewebstore.google.com/detail/trend-watcher/kjhgnigmgpafhicbkoeffjhanlicbbgd" target="_blank" rel="noopener noreferrer" className="hm-ulink">Chrome ウェブストア ↗</a>
            <Link href="/works/trend-watcher" className="hm-ulink">詳しく見る →</Link>
          </span>
        </div>
      </section>

      {/* 製品（写真つきのカード） */}
      <section id="products" className="hm-sec soft">
        <div className="hm-wrap">
          <h2 className="hm-h2">プロダクトと運用サービス</h2>
          <div className="hm-prods">
            {h.products.map((p) => (
              <Link key={p.slug} href={`/works/${p.slug}`} className="hm-prod" data-reveal>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/home/card-${p.img}.webp`} alt={p.alt} width={880} height={400} loading="lazy" decoding="async" />
                <span className="hm-prod-body">
                  <span className="hm-prod-top"><b>{p.name}</b><span className="hm-pill">{p.tag}</span></span>
                  <span className="hm-prod-line">{p.line}</span>
                  <span className="hm-go">詳しく見る →</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="hm-more-line">
            無料のサンプルと試作は <Link href="/lab" className="hm-ulink">作品集（LAB）</Link> に、ローカルで動くツールは <Link href="/local" className="hm-ulink">ローカルツール</Link> にあります。
          </p>
        </div>
      </section>

      {/* 使用技術のロゴ帯 */}
      <TechMarquee />

      {/* 3つの約束 */}
      <section className="hm-sec">
        <div className="hm-wrap">
          <h2 className="hm-h2 center">安全。手軽。ひとりで最後まで。</h2>
          <div className="hm-trust">
            {h.trust.map((t) => (
              <div key={t.k} className="hm-card" data-reveal>
                <svg className="hm-ico" viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {TRUST_ICONS[t.k]}
                </svg>
                <b>{t.t}</b>
                <p>{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金の目安 */}
      <section className="hm-sec soft">
        <div className="hm-wrap">
          <div className="hm-head2">
            <h2 className="hm-h2">料金の目安</h2>
            <Link href="/pricing" className="hm-ulink">料金ページを見る →</Link>
          </div>
          <div className="hm-cards3 four">
            {prices.map((p) => (
              <div key={p.name} className="hm-card hm-pc" data-reveal style={{ "--tone": TONE[p.tag] } as React.CSSProperties}>
                <span className="hm-pill hm-tone">{p.tag}</span>
                <b className="hm-pname">{p.name}</b>
                <div className="hm-price">
                  {p.was && <s>{p.was}</s>}
                  {p.price === "無料" ? <em className="hm-free">無料</em> : p.price}
                  {p.unit && <small> {p.unit}</small>}
                </div>
                {p.note && <p>{p.note}</p>}
              </div>
            ))}
          </div>
          <p className="hm-tax">診断・住所クリーナーは税別、自動採番・色付けは税込の価格です。</p>
        </div>
      </section>

      {/* お知らせ */}
      {news.length > 0 && (
        <section id="news" className="hm-sec">
          <div className="hm-wrap">
            <div className="hm-head2">
              <h2 className="hm-h2">お知らせ</h2>
              <Link href="/news" className="hm-ulink">お知らせをすべて見る →</Link>
            </div>
            <ul className="hm-news">
              {news.map((n) => (
                <li key={n.slug}>
                  <Link href={`/news/${n.slug}`}>
                    <time dateTime={n.date}>{fmtDate(n.date)}</time>
                    <span className="hm-pill">{KIND_LABEL[n.kind]}</span>
                    <span className="hm-nt">{n.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactBand />
    </main>
  );
}
