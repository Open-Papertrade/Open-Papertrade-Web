"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import FeatureVideo from "./FeatureVideo";

interface Showcase {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  video: { src: string; kind?: "video" | "gif"; alt: string; poster?: string };
  reverse: boolean;
}

// Each clip is a short loop recorded from the current app at 2x with sample
// accounts; its last half-second dissolves into its first. It starts (#t=) on
// the frame its poster shows, then loops from the top.
const SHOWCASES: Showcase[] = [
  {
    eyebrow: "Filings Research",
    title: "Ask any question about a company’s filings.",
    body: "Paste an SEC filing URL, wait a minute, and you can ask questions in plain English. Every answer comes with citations that link straight back to sec.gov. Click one and see the exact passage the answer came from.",
    bullets: [
      "Ask in plain English, no query language required",
      "Every claim shows the source",
      "Refuses honestly when it doesn’t know",
      "Works on 10-K, 10-Q, and 8-K filings",
    ],
    video: {
      src: "/videos/filings-research.mp4#t=10",
      kind: "video",
      alt: "Asking about the risk factors in Apple’s 10-K and scrolling to the answer and its citations",
      poster: "/posters/filings-research.webp",
    },
    reverse: false,
  },
  {
    eyebrow: "Paper Trading",
    title: "Trade with virtual money on real markets.",
    body: "Get a virtual portfolio, place market or limit orders on live prices, and track your P/L over time. Set alerts, maintain a watchlist, and keep a full transaction history. Everything a real broker does, minus the risk.",
    bullets: [
      "Live quotes from real market data",
      "Market + limit orders",
      "Portfolio, watchlist, and price alerts",
      "Multi-currency support",
    ],
    video: {
      src: "/videos/paper-trading.mp4#t=6.6",
      kind: "video",
      alt: "Buying 12 shares of AAPL at the live price on the Trade screen",
      poster: "/posters/paper-trading.webp",
    },
    reverse: true,
  },
  {
    eyebrow: "AI Coach",
    title: "An AI that reads your trades and tells you the truth.",
    body: "The AI Coach studies your actual trading history and flags patterns: revenge trades, overconfidence after wins, holding losers too long. Then it gives you specific, personalized tips based on what you’re doing.",
    bullets: [
      "Behavior score across multiple axes",
      "Detects patterns in your history",
      "Interactive chat about your positions",
      "Refuses when it doesn’t have enough data",
    ],
    video: {
      src: "/videos/ai-coach.mp4#t=3.5",
      kind: "video",
      alt: "The AI Coach moving from its overview to the patterns it found and its tips",
      poster: "/posters/ai-coach.webp",
    },
    reverse: false,
  },
  {
    eyebrow: "Backtesting",
    title: "Test any strategy before you commit to it.",
    body: "Build a trading strategy from indicators and rules, run it against years of historical market data, and see how it would have played out. Get an equity curve, win rate, drawdown, and every trade the strategy would have made.",
    bullets: [
      "Build strategies with common indicators",
      "Test over any historical window",
      "Full performance metrics + trade log",
      "Save and iterate on strategies",
    ],
    video: {
      src: "/videos/backtesting.mp4#t=12.1",
      kind: "video",
      alt: "Running the Triple EMA Trend template on META for 2022 to 2023 and reading the results",
      poster: "/posters/backtesting.webp",
    },
    reverse: true,
  },
];

export default function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const panels = useRef<(HTMLElement | null)[]>([]);

  // The player is pinned beside the panels from 60rem up; below that each
  // clip sits under its own text and plays on its own.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 60rem)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // The panel crossing the middle of the screen chooses the clip.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    panels.current.forEach((panel) => panel && io.observe(panel));
    return () => io.disconnect();
  }, []);

  return (
    <section id="showcase" className="showcase" aria-labelledby="showcase-title">
      <div className="container">
        <h2 id="showcase-title" className="showcase__title">
          The four features you’ll actually use.
        </h2>

        <div id="how-it-works" className="run">
          {SHOWCASES.map((s, i) => (
            <Fragment key={s.title}>
              <article
                ref={(el) => {
                  panels.current[i] = el;
                }}
                data-index={i}
                className={`run__panel${i === active ? " is-active" : ""}`}
                style={{ "--row": i + 1 } as CSSProperties}
              >
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <ul className="run__list">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>

              <div className={`run__media${i === active ? " is-active" : ""}`}>
                <FeatureVideo
                  src={s.video.src}
                  kind={s.video.kind}
                  poster={s.video.poster}
                  alt={s.video.alt}
                  caption={s.eyebrow}
                  active={pinned ? i === active : true}
                />
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
