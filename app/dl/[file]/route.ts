import { NextResponse } from "next/server";

// ZIP のダウンロード数を数えてから、本来のファイルへ送る（回数だけ保存。個人情報は取らない）
export const dynamic = "force-dynamic";

const FILES = new Set([
  "kintone-business-days-sample.zip",
  "kintone-auto-numbering-free.zip",
  "kintone-list-highlight-free.zip",
]);
const URL_ = process.env.SUPABASE_URL ?? "https://fpdyjvhmbjyzyxmiwlaa.supabase.co";
// 公開してよい publishable キー（関数 ahill_count_download を呼ぶことしかできない）
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_i_ochJ2NZZ0QHLYmUAdClA_WItxfOZO";

export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!FILES.has(file)) return new NextResponse("Not found", { status: 404 });
  try {
    await fetch(`${URL_}/rest/v1/rpc/ahill_count_download`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_file: file }),
      signal: AbortSignal.timeout(2500),
    });
  } catch {
    // 数えられなくても、ダウンロードは必ず通す
  }
  return NextResponse.redirect(new URL(`/downloads/${file}`, req.url), 302);
}
