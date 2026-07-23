import { Check } from "lucide-react";
import FeatureVideo from "./FeatureVideo";

interface Showcase {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  video: { src: string; kind?: "video" | "gif"; alt: string };
  reverse: boolean;
}

const SHOWCASES: Showcase[] = [
  {
    eyebrow: "Filings Research",
    title: "Ask any question about a company's filings.",
    body: "Paste an SEC filing URL, wait a minute, and you can ask questions in plain English. Every answer comes with citations that link straight back to sec.gov. Click one and see the exact passage the answer came from.",
    bullets: [
      "Ask in plain English, no query language required",
      "Every claim shows the source",
      "Refuses honestly when it doesn't know",
      "Works on 10-K, 10-Q, and 8-K filings",
    ],
    video: { src: "/videos/filings-research.mp4", kind: "video", alt: "Filings Research walkthrough" },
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
    video: { src: "/videos/paper-trading.mp4", kind: "video", alt: "Paper Trading walkthrough" },
    reverse: true,
  },
  {
    eyebrow: "AI Coach",
    title: "An AI that reads your trades and tells you the truth.",
    body: "The AI Coach studies your actual trading history and flags patterns: revenge trades, overconfidence after wins, holding losers too long. Then it gives you specific, personalized tips based on what you're doing.",
    bullets: [
      "Behavior score across multiple axes",
      "Detects patterns in your history",
      "Interactive chat about your positions",
      "Refuses when it doesn't have enough data",
    ],
    video: { src: "/videos/ai-coach.gif", kind: "gif", alt: "AI Coach walkthrough" },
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
    video: { src: "/videos/backtesting.mp4", kind: "video", alt: "Backtesting walkthrough" },
    reverse: true,
  },
];

export default function FeatureShowcase() {
  return (
    <section id="showcase" className="relative py-24 border-t border-[var(--border-primary)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-muted)] bg-[var(--bg-card)]/50 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)]">
            Take a closer look
          </div>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl tracking-[-0.02em] gradient-text">
            The four features you'll <span className="gradient-text-accent italic">actually use.</span>
          </h2>
        </div>

        <div className="space-y-32">
          {SHOWCASES.map((s) => (
            <div
              key={s.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                s.reverse ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Text side */}
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-4">
                  {s.eyebrow}
                </div>
                <h3 className="font-serif text-3xl md:text-4xl tracking-[-0.02em] gradient-text">
                  {s.title}
                </h3>
                <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {s.body}
                </p>
                <ul className="mt-6 space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <div className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex items-center justify-center">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-[14px] text-[var(--text-primary)]">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Video side */}
              <div>
                <FeatureVideo
                  src={s.video.src}
                  kind={s.video.kind}
                  alt={s.video.alt}
                  glow
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
