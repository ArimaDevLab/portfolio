"use client";

import Link from "next/link";
import { useState } from "react";
import { TOWN_SVG } from "./town-svg";

type Notice = { label: string; text: string; href: string };

type Props = {
  notice?: Notice;
  headline: string[];
  accent: string;
  lead: string;
};

/** 最初の画面：画面いっぱいの「浮島の街」と、左に見出し。建物のピンから各ページへ */
export default function TownHero({ notice, headline, accent, lead }: Props) {
  const [paused, setPaused] = useState(false);
  const mark = (line: string) => {
    if (!accent || !line.includes(accent)) return line;
    const [a, b] = line.split(accent);
    return (<>{a}<em className="tw-mark">{accent}</em>{b}</>);
  };

  return (
    <section className={`tw${paused ? " is-paused" : ""}`}>
      <div className="tw-stage">
        <svg
          className="tw-svg"
          viewBox="0 0 1600 900"
          role="img"
          aria-label="kintone工房・診断ラボ・ローカル倉庫・作品の公園が並ぶ、浮島の街のイラスト"
          dangerouslySetInnerHTML={{ __html: TOWN_SVG }}
        />
      </div>
      <div className="tw-fade" aria-hidden="true" />

      <div className="tw-inner">
        <div className="tw-text">
          {notice && (
            <Link href={notice.href} className="sv-notice">
              <span className="sv-notice-label">{notice.label}</span>
              <span className="sv-notice-text">{notice.text}</span>
              <span className="sv-notice-arrow" aria-hidden="true">→</span>
            </Link>
          )}
          <h1>{headline.map((l) => <span key={l}>{mark(l)}</span>)}</h1>
          <p className="tw-lead">{lead}</p>
          <div className="tw-cta">
            <Link className="button primary large arrow" href="/contact">無料で相談する</Link>
            <a className="sv-sub" href="#works">プロダクトを見る</a>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="tw-pause"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
      >
        {paused ? "動きを再生" : "動きを止める"}
      </button>
    </section>
  );
}
