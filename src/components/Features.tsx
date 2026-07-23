import { LineChart, FlaskConical, Brain, Users, FileSearch, Trophy } from "lucide-react";

const FEATURES = [
  {
    icon: LineChart,
    title: "Paper Trading",
    description:
      "Trade with virtual money on real live markets. Practice risk-free, learn without losing anything.",
    image: "/features/paper-trading.svg",
  },
  {
    icon: FlaskConical,
    title: "Backtesting",
    description:
      "Build a trading strategy, run it against years of historical data, and see how it would have performed.",
    image: "/features/backtesting.svg",
  },
  {
    icon: Brain,
    title: "AI Coach",
    description:
      "An AI that reads your actual trades and gives feedback on patterns, weaknesses, and personalized tips.",
    image: "/features/ai-coach.svg",
  },
  {
    icon: FileSearch,
    title: "Filings Research",
    description:
      "Ask questions about any SEC filing. Every answer shows you exactly where it came from, so you can click and verify.",
    image: "/features/filings-research.svg",
    highlighted: true,
  },
  {
    icon: Users,
    title: "Copy Trading",
    description:
      "Follow other traders on the platform and mirror their trades. Learn from what real people actually do.",
    image: "/features/copy-trading.svg",
  },
  {
    icon: Trophy,
    title: "Leaderboard & Friends",
    description:
      "Compete on returns, unlock achievements, add friends, compare portfolios side-by-side.",
    image: "/features/leaderboard.svg",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="What's inside"
          title="Everything you need to learn trading."
          description="Six tools that work together. All in one open-source app that runs on your laptop."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`glass-card card-hover rounded-2xl p-5 flex flex-col ${
                f.highlighted ? "spotlight-border" : ""
              }`}
            >
              {/* Feature illustration */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-primary)] bg-[var(--bg-card-inner)]">
                <img
                  src={f.image}
                  alt={`${f.title} illustration`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    f.highlighted
                      ? "bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white shadow-lg shadow-[var(--accent-primary)]/20"
                      : "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                  }`}
                >
                  <f.icon size={16} />
                </div>
                <div className="text-[16px] font-semibold text-[var(--text-primary)]">
                  {f.title}
                </div>
              </div>

              <p className="mt-3 text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-muted)] bg-[var(--bg-card)]/50 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)]">
        {eyebrow}
      </div>
      <h2 className="mt-6 font-serif text-4xl md:text-5xl tracking-[-0.02em] gradient-text">
        {title}
      </h2>
      <p className="mt-4 text-[15px] text-[var(--text-secondary)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
