import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "legal");

export type LegalDoc = { slug: string; title: string; updated: string; description: string; html: string };

export function getLegalSlugs(): string[] {
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
}

export function getLegal(slug: string): LegalDoc | undefined {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, "utf-8"));
  return {
    slug,
    title: String(data.title),
    updated: String(data.updated ?? ""),
    description: String(data.description ?? ""),
    html: marked.parse(content, { async: false }) as string,
  };
}
