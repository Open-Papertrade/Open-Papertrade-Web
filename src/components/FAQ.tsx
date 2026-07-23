"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Is this real trading?",
    a: "No. All trades are simulated with virtual money on real market prices. You can't lose or make actual money. It's designed for learning, testing strategies, and getting comfortable with how markets work.",
  },
  {
    q: "Is it really free?",
    a: "Yes. Open Papertrade is open source under AGPL-3.0. No subscription, no paywall, no ads. The only thing you might pay for is an optional AI provider if you want to use the smart-answer features, and even that's free if you use local models.",
  },
  {
    q: "Do I need to sign up somewhere?",
    a: "The only account you need is on your own machine. Everything runs locally, so you're not signing up on our servers because there are no servers. Optionally, you can add an AI API key if you want the coach and filings features to work.",
  },
  {
    q: "What is the AI Coach actually doing?",
    a: "It reads your trade history and gives you feedback on patterns it sees, like trading too much after a win, hanging onto losing positions, or being over-concentrated in one sector. It also has an interactive chat where you can ask it about your portfolio directly.",
  },
  {
    q: "How does the SEC filings feature work?",
    a: "Paste any SEC filing URL, wait about a minute for it to be processed, and then you can ask questions about it in plain English. Every answer has clickable citations that link back to the exact passage in the original filing on sec.gov.",
  },
  {
    q: "What if the AI doesn't know the answer?",
    a: "It tells you. Instead of making something up, it responds with \"I don't have enough information to answer that.\" This is intentional. We'd rather have an honest \"I don't know\" than a confident but wrong answer.",
  },
  {
    q: "Can I use my own trading strategies?",
    a: "Yes. The backtesting engine lets you build strategies from common technical indicators and rules, test them against historical data, and iterate. Save your strategies, share them with friends, or run them against different date ranges.",
  },
  {
    q: "What data does it use?",
    a: "Live and historical market data comes from Finnhub (with Yahoo Finance as a fallback). SEC filings come straight from EDGAR. No paid data feeds required for anything.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 border-t border-[var(--border-primary)]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-muted)] bg-[var(--bg-card)]/50 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)]">
            FAQ
          </div>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl tracking-[-0.02em] gradient-text">
            Questions, <span className="gradient-text-accent italic">answered honestly.</span>
          </h2>
        </div>

        <div className="mt-16 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`glass-card rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? "border-[var(--accent-primary)]/30" : ""
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={`text-[15px] font-medium transition-colors ${
                      isOpen ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {f.q}
                  </span>
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                      isOpen
                        ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                        : "border-[var(--border-muted)] text-[var(--text-muted)]"
                    }`}
                  >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-[14px] text-[var(--text-secondary)] leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
