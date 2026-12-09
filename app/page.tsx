import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import RevealObserver from "@/components/RevealObserver";
import { fmtDate, getNews, KIND_LABEL } from "@/lib/news";
import { getWork, getWorks } from "@/lib/works";
import { site } from "@/site.config";
import "./home.css";

// 掲載（窓の杜など）の名前：「〜（英語名）」の括弧の中を短い名前に。「（無料）」のような添え書きは名前にしない
const shortName = (title: string) =>
  title.match(/（(?!無料）)([^）]+)）\s*$/)?.[1] ?? title.replace(/（無料）\s*$/, "");

export default function Home() {
  const h = site.home;
  const news = getNews().slice(0, 3);

  const pressed = getWorks()
    .filter((w) => w.press)
    .sort((a, b) => Number(!!b.press?.headline) - Number(!!a.press?.headline));
  const SHOW = 8;

  const cards = h.cards.map((slug) => ({ slug, w: getWork(slug) })).filter((c) => c.w?.before && c.w?.after);
  const more = h.more.map((slug) => getWork(slug)).filter((w) => !!w);

  // 料金の目安は、料金ページと同じ設定から取る
  const plan = site.pricing.plans[0];
  const addr = site.pricing.products.find((p) => p.key === "address-cleaner");
  const ocr = site.pricing.products.find((p) => p.key === "passbook-ocr");
  const prices = [
    { tag: "診断", name: plan.name, price: plan.price, unit: "", was: plan.was, note: plan.priceNote },
    addr && { tag: "プラグイン", name: "住所クリーナー", price: "3,000円〜", unit: "/ 月", note: addr.badge ?? "", href: addr.href },
    ocr && { tag: "買い切り", name: "通帳OCR転記ツール", price: "14,800円", unit: "（1ライセンス）", note: "体験版もあります", href: ocr.href },
  ].filter(Boolean) as { tag: string; name: string; price: string; unit: string; was?: string; note: string; href?: string }[];

  return (
    <main className="hm">
      <RevealObserver />

      {/* ファーストビュー */}
      <section className="hm-hero">
        <div className="hm-wrap hm-hero-in">
          <div className="hm-hero-text">
            <Link href={site.hero.notice.href} className="hm-notice">
              <b>{site.hero.notice.label}</b>
              {site.hero.notice.text} →
            </Link>
            <h1>
              {site.hero.headline[0]}
              <br />
              {site.hero.headline[1]}
            </h1>
            <p className="hm-lead">
              診断。整理。黒塗り。転記。
              <br />
              いまの「手でやっている作業」を、プロダクトと受託開発で片づけます。企画から公開まで、ひとりで担当します。
            </p>
            <div className="hm-cta">
              <Link className="hm-btn" href="/contact">無料で相談する</Link>
              <Link className="hm-btn2" href="/pricing">料金の目安を見る</Link>
            </div>
          </div>

          <div className="hm-shots" aria-label="実際の画面（一部）">
            <figure className="hm-shot s1">
              <figcaption><b>ガバナンス診断</b><span>レポートの一部</span></figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/hero-check.webp" alt="診断レポートの集計（対象アプリ、要対応の件数）" width={676} height={116} />
            </figure>
            <figure className="hm-shot s2">
              <figcaption><b>住所クリーナー</b><span>変更前の確認画面</span></figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/hero-address.webp" alt="住所の一括正規化：変更内容の確認画面" width={777} height={398} />
            </figure>
            <figure className="hm-shot s3">
              <figcaption><b>黒塗り添付</b><span>黒塗りした画像（例）</span></figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/hero-redact.webp" alt="問い合わせ画面の個人情報を自動で黒塗りした例" width={520} height={262} />
            </figure>
          </div>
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

      {/* 悩みから選ぶ */}
      <section id="products" className="hm-sec">
        <div className="hm-wrap">
          <h2 className="hm-h2">こんな「手作業」はありませんか？</h2>
          <p className="hm-sub">当てはまるものから、解決するプロダクトに進めます。</p>
          <div className="hm-rows" data-reveal>
            {h.pains.map((r) => (
              <Link key={r.slug} href={`/works/${r.slug}`} className="hm-row">
                <span className="hm-pain">{r.pain}</span>
                <span className="hm-arrow" aria-hidden="true">→</span>
                <span className="hm-sol"><b>{r.name}</b><span>{r.what}</span></span>
                <span className="hm-pill">{r.tag}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ビフォー／アフター */}
      <section className="hm-sec soft">
        <div className="hm-wrap">
          <h2 className="hm-h2">プロダクト</h2>
          <p className="hm-sub">使う前と使ったあとで、作業がどう変わるか。</p>
          <div className="hm-cards3">
            {cards.map(({ slug, w }) => (
              <Link key={slug} href={`/works/${slug}`} className="hm-card" data-reveal>
                <span className="hm-card-top"><b>{h.cardNames[slug] ?? w!.title}</b><span className="hm-pill">{h.cardTags[slug]}</span></span>
                <span className="hm-ba before"><i>BEFORE</i><span>{w!.before}</span></span>
                <span className="hm-ba after"><i>AFTER</i><span>{w!.after}</span></span>
                <span className="hm-go">詳しく見る →</span>
              </Link>
            ))}
          </div>
          <div className="hm-cards2">
            {more.map((w) => (
              <Link key={w!.slug} href={`/works/${w!.slug}`} className="hm-card small" data-reveal>
                <span className="hm-card-top"><b>{shortName(w!.title) === w!.title ? w!.title : w!.title.replace(/（[^）]+）\s*$/, "")}</b></span>
                <span className="hm-small-d">{w!.summary}</span>
              </Link>
            ))}
          </div>
          <p className="hm-more-line">
            無料のサンプルと試作は <Link href="/lab" className="hm-ulink">作品集（LAB）</Link> に、ローカルで動くツールは <Link href="/local" className="hm-ulink">ローカルツール</Link> にあります。
          </p>
        </div>
      </section>

      {/* 3つの約束 */}
      <section className="hm-sec">
        <div className="hm-wrap">
          <h2 className="hm-h2 center">安全。手軽。ひとりで最後まで。</h2>
          <div className="hm-trust">
            {h.trust.map((t) => (
              <div key={t.k} className="hm-card" data-reveal>
                <span className="hm-k">{t.k}</span>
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
          <div className="hm-cards3">
            {prices.map((p) => (
              <div key={p.name} className="hm-card" data-reveal>
                <span className="hm-pill">{p.tag}</span>
                <b className="hm-pname">{p.name}</b>
                <div className="hm-price">
                  {p.was && <s>{p.was}</s>}
                  {p.price}
                  {p.unit && <small> {p.unit}</small>}
                </div>
                {p.note && <p>{p.note}</p>}
              </div>
            ))}
          </div>
          <p className="hm-tax">価格は税別です。</p>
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
