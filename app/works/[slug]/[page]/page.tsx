import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork } from "@/lib/works";
import { getAllWorkPages, getWorkPage, getWorkPages } from "@/lib/workPages";
import { site } from "@/site.config";

type Props = { params: Promise<{ slug: string; page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // 公開中の作品の下のページだけを作る
  return getAllWorkPages()
    .filter((p) => getWork(p.work))
    .map((p) => ({ slug: p.work, page: p.page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const work = getWork(slug);
  const doc = getWorkPage(slug, page);
  if (!work || !doc) return {};
  const title = `${doc.title}｜${work.title} | ${site.name}`;
  return {
    title,
    description: work.summary,
    openGraph: { type: "article", siteName: site.name, title, description: work.summary, locale: "ja_JP", images: [{ url: work.cover }] },
    twitter: { card: "summary_large_image", title, description: work.summary, images: [work.cover] },
  };
}

export default async function WorkSubPage({ params }: Props) {
  const { slug, page } = await params;
  const work = getWork(slug);
  const doc = getWorkPage(slug, page);
  if (!work || !doc) notFound();
  const pages = getWorkPages(slug);
  return (
    <main className="work">
      <Link href={`/works/${slug}`} className="back">
        {work.title}へ戻る
      </Link>
      <p className="work-sub-parent">{work.title}</p>
      <h1>{doc.title}</h1>
      <nav className="work-subnav" aria-label={`${work.title}のページ`}>
        <ul>
          <li>
            <Link href={`/works/${slug}`}>紹介</Link>
          </li>
          {pages.map((p) => (
            <li key={p.page}>
              {p.page === page ? (
                <span aria-current="page">{p.title}</span>
              ) : (
                <Link href={`/works/${slug}/${p.page}`}>{p.title}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
    </main>
  );
}
