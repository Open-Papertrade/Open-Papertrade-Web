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

// Each image is a 2x screenshot of the current app, signed in as a sample
// account whose trades use real market closes: the moment each tool does its
// job, with no pointer on it. Rows pair by shape: 8 + 4, then 5 + 7, then 6 + 6.
const FEATURES: Feature[] = [
  {
    slug: "filings-research",
    title: "Filings Research",
    description:
      "Ask questions about any SEC filing. Every answer shows you exactly where it came from, so you can click and verify.",
    image: "/features/filings-research.webp",
    width: 1800,
    height: 984,
    alt: "An answer about the risk factors in Apple’s 10-K, marked high confidence, with numbered citation markers above the first cited Risk Factors passage and its source link.",
    span: 8,
    highlighted: true,
  },
  {
    slug: "copy-trading",
    title: "Copy Trading",
    description:
      "Follow other traders on the platform and mirror their trades. Learn from what real people actually do.",
    image: "/features/copy-trading.webp",
    width: 882,
    height: 948,
    alt: "The Mirror dialog for copying @leo-daytrade: a 28.46% return and a 66.7% win rate over 9 trades, the funds to allocate from your buying power, and the trade delay.",
    span: 4,
    fill: true,
  },
  {
    slug: "paper-trading",
    title: "Paper Trading",
    description:
      "Trade with virtual money on real live markets. Practice risk-free, learn without losing anything.",
    image: "/features/paper-trading.webp",
    width: 1300,
    height: 1095,
    alt: "The Trade screen for AAPL: the live quote and your 30 shares, a one-month candlestick chart, an order ticket for 12 shares, and your recent trades.",
    span: 5,
  },
  {
    slug: "backtesting",
    title: "Backtesting",
    description:
      "Build a trading strategy, run it against years of historical data, and see how it would have performed.",
    image: "/features/backtesting.webp",
    width: 1700,
    height: 1005,
    alt: "Backtest results for the Triple EMA Trend template on META from 2022 to 2023: a 24.04% return, a Sharpe ratio of 1.28, a 7.1% maximum drawdown, 19.7 points ahead of buy and hold, and the equity curve.",
    span: 7,
  },
  {
    slug: "ai-coach",
    title: "AI Coach",
    description:
      "An AI that reads your actual trades and gives feedback on patterns, weaknesses, and personalized tips.",
    image: "/features/ai-coach.webp",
    width: 1500,
    height: 688,
    alt: "The AI Coach overview: 23 trades, a 55.6% win rate and a 5.49% return, two things you are doing well, and a B trading score drawn across five axes.",
    span: 6,
  },
  {
    slug: "leaderboard",
    title: "Leaderboard & Friends",
    description:
      "Compete on returns, unlock achievements, add friends, compare portfolios side-by-side.",
    image: "/features/leaderboard.webp",
    width: 1500,
    height: 686,
    alt: "The leaderboard podium, with Leo Kowalski first, Maria Martinez second and you third, above the next three traders.",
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
