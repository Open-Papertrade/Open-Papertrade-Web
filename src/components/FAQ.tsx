"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Is this real trading?",
    a: "No. All trades are simulated with virtual money on real market prices. You can’t lose or make actual money. It’s designed for learning, testing strategies, and getting comfortable with how markets work.",
  },
  {
    q: "What does it cost?",
    a: "A monthly subscription is ₹1,800 a month. Self-hosted is ₹16,000, once, after a 14-day free trial, and you can add maintenance and customer support for ₹500 a month. The code stays open source under AGPL-3.0. The only other cost is an optional AI provider if you want the smart-answer features, and even that’s free if you use local models.",
  },
  {
    q: "Do I need to sign up somewhere?",
    a: "Self-hosted, the only account you need is on your own machine. Everything runs locally, so you’re not signing up on our servers. Optionally, you can add an AI API key if you want the coach and filings features to work.",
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
    q: "What if the AI doesn’t know the answer?",
    a: "It tells you. Instead of making something up, it responds with “I don’t have enough information to answer that.” This is intentional. We’d rather have an honest “I don’t know” than a confident but wrong answer.",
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
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <h2 id="faq-title" className="faq__title">
          Questions, answered honestly.
        </h2>

        <div className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`qa${isOpen ? " is-open" : ""}`}>
                <h3 className="qa__q">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="qa__btn"
                  >
                    <span>{f.q}</span>
                    <Plus size={20} aria-hidden="true" className="qa__icon" />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="qa__a"
                >
                  <div>
                    <p>{f.a}</p>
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
