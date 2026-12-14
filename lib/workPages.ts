import fs from "node:fs";
import path from "node:path";
import { renderMarkdown } from "./markdown";

// 作品の紹介ページからたどる下のページ（導入手順・よくある質問など）
// content/works/<作品のslug>/<ページ名>.md に置く。ページの名前は本文の先頭の「# 見出し」から取る
const DIR = path.join(process.cwd(), "content", "works");

/** 並べる順番（ここに無いページは後ろに名前順で並ぶ） */
const ORDER = ["setup", "pricing", "faq", "changelog"];

export type WorkPage = { work: string; page: string; title: string; html: string };

function read(work: string, page: string): WorkPage {
  const src = fs.readFileSync(path.join(DIR, work, `${page}.md`), "utf8");
  const h1 = src.match(/^#\s+(.+)$/m);
  return {
    work,
    page,
    title: h1 ? h1[1].trim() : page,
    html: renderMarkdown(h1 ? src.replace(h1[0], "") : src),
  };
}

function rank(page: string): number {
  const i = ORDER.indexOf(page);
  return i === -1 ? ORDER.length : i;
}

/** その作品の下のページを、並べる順番で返す */
export function getWorkPages(work: string): WorkPage[] {
  const dir = path.join(DIR, work);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((p) => read(work, p));
}

/** 下のページがある作品と、そのページの組をすべて返す */
export function getAllWorkPages(): WorkPage[] {
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => getWorkPages(d.name));
}

export function getWorkPage(work: string, page: string): WorkPage | undefined {
  return getWorkPages(work).find((p) => p.page === page);
}
