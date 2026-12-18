// 使用技術のロゴ帯（横に流れ続ける）。CSS だけで動くのでクライアント側の JS は不要。
// ロゴは各社の公式配布ファイル（public/logos/tech/）を加工せずに使う。

type Tech = { name: string; logo: string };

const TECHS: Tech[] = [
  { name: "Claude Code", logo: "claudecode.svg" },
  { name: "Gemini", logo: "gemini.svg" },
  { name: "Next.js", logo: "nextjs.svg" },
  { name: "React", logo: "react.svg" },
  { name: "TypeScript", logo: "typescript.svg" },
  { name: "Git", logo: "git.svg" },
  { name: "Vercel", logo: "vercel.svg" },
  // { name: "kintone", logo: "kintone.svg" }, // 利用申請が通ったら追加
  { name: "Supabase", logo: "supabase.svg" },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="tm-row" aria-hidden={hidden || undefined}>
      {TECHS.map((t) => (
        <li key={t.name} className="tm-chip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/logos/tech/${t.logo}`} alt="" width={26} height={26} loading="lazy" decoding="async" />
          <span>{t.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <section className="tm" aria-labelledby="tm-title">
      <div className="hm-wrap tm-head">
        <span className="tm-eyebrow">TECH STACK</span>
        <h2 id="tm-title" className="tm-title">つくるときに使っている技術</h2>
      </div>
      <div className="tm-view">
        {/* 同じ列を4回並べ、全体を半分（2列分）ずらしてつなぎ目なくループさせる。項目が少なくても画面幅を埋められるように4回 */}
        <div className="tm-track">
          <Row />
          <Row hidden />
          <Row hidden />
          <Row hidden />
        </div>
      </div>
      <p className="tm-credit">Git Logo by Jason Long is licensed under CC BY 3.0.</p>
    </section>
  );
}
