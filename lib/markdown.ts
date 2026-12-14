import { Marked } from "marked";

/** 見出しの文字から、ページ内リンク（#…）用の id を作る。空白は - に、かっこは取り除く */
export function headingId(text: string): string {
  return text.trim().replace(/[()（）]/g, "").replace(/\s+/g, "-");
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 見出しに id を付けて、「紹介ページの〇〇」のようなページ内リンクで飛べるようにする
const md = new Marked({
  renderer: {
    heading({ tokens, depth, text }) {
      return `<h${depth} id="${escapeAttr(headingId(text))}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
  },
});

export function renderMarkdown(src: string): string {
  return md.parse(src, { async: false }) as string;
}
