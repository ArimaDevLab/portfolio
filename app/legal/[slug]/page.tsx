import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLegal, getLegalSlugs } from "@/lib/legal";
import { site } from "@/site.config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getLegalSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getLegal((await params).slug);
  if (!doc) return {};
  return { title: `${doc.title} | ${site.name}`, description: doc.description };
}

export default async function LegalPage({ params }: Props) {
  const doc = getLegal((await params).slug);
  if (!doc) notFound();
  return (
    <main className="work">
      <Link href="/" className="back">トップへ戻る</Link>
      <h1>{doc.title}</h1>
      {doc.updated && <p className="meta">最終更新：{doc.updated}</p>}
      <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
    </main>
  );
}
