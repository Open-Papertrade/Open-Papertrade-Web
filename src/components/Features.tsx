import type { CSSProperties } from "react";

interface Feature {
  slug: string;
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  span: number;   // columns of twelve the tile takes from 60rem up
  fill?: boolean; // the shot stretches to its row instead of keeping its ratio
  highlighted?: boolean;
}

// Each image is a still cropped from the app's own screen recordings
// (public/videos): the moment each tool does its job, with no pointer on it.
// Rows pair by shape: 8 + 4, then 5 + 7, then 6 + 6.
const FEATURES: Feature[] = [
  {
    slug: "filings-research",
    title: "Filings Research",
    description:
      "Ask questions about any SEC filing. Every answer shows you exactly where it came from, so you can click and verify.",
    image: "/features/filings-research.webp",
    width: 952,
    height: 444,
    alt: "An answer about Apple’s 10-K risk factors with numbered citation markers, above the cited 10-K passage and its source link.",
    span: 8,
    highlighted: true,
  },
  {
    slug: "copy-trading",
    title: "Copy Trading",
    description:
      "Follow other traders on the platform and mirror their trades. Learn from what real people actually do.",
    image: "/features/copy-trading.webp",
    width: 550,
    height: 488,
    alt: "The Mirror dialog for copying @leo-daytrade: their return, win rate and trades, and the funds to allocate.",
    span: 4,
    fill: true,
  },
  {
    slug: "paper-trading",
    title: "Paper Trading",
    description:
      "Trade with virtual money on real live markets. Practice risk-free, learn without losing anything.",
    image: "/features/paper-trading.webp",
    width: 564,
    height: 368,
    alt: "A one-month candlestick chart on the Trade screen.",
    span: 5,
  },
  {
    slug: "backtesting",
    title: "Backtesting",
    description:
      "Build a trading strategy, run it against years of historical data, and see how it would have performed.",
    image: "/features/backtesting.webp",
    width: 944,
    height: 434,
    alt: "Backtest results for an RSI mean-reversion strategy: total return, win rate, Sharpe ratio, drawdown and the equity curve.",
    span: 7,
  },
  {
    slug: "ai-coach",
    title: "AI Coach",
    description:
      "An AI that reads your actual trades and gives feedback on patterns, weaknesses, and personalized tips.",
    image: "/features/ai-coach.webp",
    width: 886,
    height: 430,
    alt: "The AI Coach overview recommending “Learn to Take Profits” and “Reduce RELIANCE.NS Concentration”.",
    span: 6,
  },
  {
    slug: "leaderboard",
    title: "Leaderboard & Friends",
    description:
      "Compete on returns, unlock achievements, add friends, compare portfolios side-by-side.",
    image: "/features/leaderboard.webp",
    width: 958,
    height: 448,
    alt: "The leaderboard: your rank, level and return above the top three traders.",
    span: 6,
  },
];

export default function Features() {
  return (
    <section id="features" className="features" aria-labelledby="features-title">
      <div className="container">
        <header className="head">
          <h2 id="features-title">Six tools that work together.</h2>
        </header>

        <div className="bento">
          {FEATURES.map((f) => (
            <article
              key={f.slug}
              className={`tool${f.highlighted ? " tool--lead" : ""}${f.fill ? " tool--fill" : ""}`}
              style={{ "--span": f.span, "--ratio": `${f.width} / ${f.height}` } as CSSProperties}
            >
              <div className="tool__text">
                <h3 className="tool__title">{f.title}</h3>
                <p className="tool__desc">{f.description}</p>
              </div>
              <div
                className="tool__shot"
                data-slot={`tool-${f.slug}`}
                data-kind="product"
                data-alt={`A screen from ${f.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.image}
                  alt={f.alt}
                  width={f.width}
                  height={f.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
