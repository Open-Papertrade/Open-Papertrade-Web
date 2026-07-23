import { Heart, Lock, Coins, Wrench } from "lucide-react";

const REASONS = [
  {
    icon: Coins,
    title: "It's free",
    body: "No subscription, no trial, no paywall. Free for personal, educational, and commercial use.",
  },
  {
    icon: Lock,
    title: "Your data stays with you",
    body: "Everything runs on your own machine. Nothing gets shipped to our servers, because there are no servers.",
  },
  {
    icon: Wrench,
    title: "Fully customizable",
    body: "The whole codebase is open. Fork it, change it, add features. Every design choice is inspectable.",
  },
  {
    icon: Heart,
    title: "Built to last",
    body: "AGPL-3.0 licensed, so hosted derivatives must stay open source. Can't disappear or get bought out.",
  },
];

export default function WhyOpen() {
  return (
    <section className="relative py-24 border-t border-[var(--border-primary)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-muted)] bg-[var(--bg-card)]/50 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)]">
            Why open source
          </div>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl tracking-[-0.02em] gradient-text">
            Free, private, and <span className="gradient-text-accent italic">yours forever.</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {REASONS.map((r) => (
            <div key={r.title} className="glass-card card-hover rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/5 border border-[var(--accent-primary)]/20 flex items-center justify-center text-[var(--accent-primary)] mb-5">
                <r.icon size={18} />
              </div>
              <div className="text-[16px] font-semibold text-[var(--text-primary)] mb-2">
                {r.title}
              </div>
              <div className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {r.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
