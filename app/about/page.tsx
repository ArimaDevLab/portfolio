import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import ChatReplay from "@/components/about/ChatReplay";
import EasterEggs from "@/components/about/EasterEggs";
import ContactBand from "@/components/ContactBand";
import RevealObserver from "@/components/RevealObserver";
import SectionHead from "@/components/SectionHead";
import Link from "next/link";
import { getWork } from "@/lib/works";
import { site } from "@/site.config";
import "./about.css";

export const metadata: Metadata = {
  title: `私について | ${site.name}`,
  description: site.profile.lead,
};

export default function AboutPage() {
  const count = (cats: readonly { items: readonly { slug: string }[] }[]) =>
    cats.reduce((n, c) => n + c.items.filter((i) => getWork(i.slug)).length, 0);
  // 両方に載せている作品があるので、同じものは1本と数える
  const slugs = new Set([...site.productCategories, ...site.labCategories].flatMap((c) => c.items.map((i) => i.slug)));
  const total = [...slugs].filter((s) => getWork(s)).length;
  const kintoneCount = count(site.productCategories.filter((c) => c.key === "kintone"));
  const stats = [
    { n: total, unit: "本", label: "公開・試作したプロダクト" },
    { n: kintoneCount, unit: "本", label: "kintoneのプロダクト" },
    { n: site.skills.places.n, unit: "か所", label: site.skills.places.label, note: site.skills.places.note },
    { n: 1, unit: "回", label: "窓の杜で見出し掲載", hot: true },
  ];
  return (
    <main className="ab">
      <RevealObserver />
      <EasterEggs />

      <AboutHero lead={site.profile.lead} name={site.name} />

      <section className="section ab-style">
        <div className="section-inner">
          <SectionHead eyebrow="STYLE" title="人が決めて、AIが書く" lead="何をつくるか、どう動くべきか、何を正解とするかは自分で決めます。AIには実装と測定を任せ、出てきた数字を見て次を決めます。" />
          <div className="ab-style-grid">
            <div className="ab-style-text" data-reveal>
              <h3>{site.about.title}</h3>
              {site.about.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div data-reveal><ChatReplay /></div>
          </div>
          <ul className="ab-points">
            {site.profile.points.map((pt, i) => (
              <li key={pt.title} data-reveal>
                <span className="about-no">{String(i + 1).padStart(2, "0")}</span>
                <h4>{pt.title}</h4>
                <p>{pt.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section ab-sk">
        <div className="section-inner">
          <SectionHead eyebrow="SKILLS" title="使っている道具と、それで作ったもの" lead={site.skills.lead} />
          <ul className="ab-sk-stats">
            {stats.map((st) => (
              <li key={st.label} className={st.hot ? "o" : ""} data-reveal>
                <b>{st.n}<small>{st.unit}</small></b>
                <span>{st.label}</span>
                {st.note && <em>{st.note}</em>}
              </li>
            ))}
          </ul>
          {site.skills.groups.map((g) => (
            <div key={g.en} className="ab-sk-grp">
              <div className="ab-sk-gl"><span>{g.en}</span><b>{g.ja}</b></div>
              <ul className="ab-sk-cards">
                {g.tools.map((t) => {
                  const made = t.works.flatMap((slug) => {
                    const w = getWork(slug);
                    return w ? [w] : [];
                  });
                  const badge = "badge" in t ? (t.badge === "kintone" ? `${kintoneCount}プロダクト` : t.badge) : undefined;
                  return (
                    <li key={t.name} className="ab-sk-card" data-reveal>
                      <div className="ab-sk-head"><h3>{t.name}</h3>{badge && <span className="ab-sk-badge">{badge}</span>}</div>
                      <p className="ab-sk-role">{t.role}</p>
                      <p className="ab-sk-body">{t.body}</p>
                      {made.length > 0 && (
                        <div className="ab-sk-made">
                          <span>これで作ったもの</span>
                          <div className="ab-sk-th">
                            {made.map((w) => (
                              <Link key={w.slug} href={`/works/${w.slug}`} title={w.title}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={w.cover ?? "/og-2.jpg"} alt={w.title} loading="lazy" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="ab-sk-grp also">
            <div className="ab-sk-gl"><span>ALSO</span><b>そのほか</b></div>
            <ul className="ab-sk-also">{site.skills.also.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}
