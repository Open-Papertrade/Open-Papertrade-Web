import { ArrowRight, Github, Sparkles } from "lucide-react";
import FeatureVideo from "./FeatureVideo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] -translate-y-1/2 glow-orange"
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Announcement pill */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-muted)] bg-[var(--bg-card)]/50 backdrop-blur-sm text-[12px] text-[var(--text-secondary)]">
            <Sparkles size={12} className="text-[var(--accent-primary)]" />
            <span>Free · Open source · Runs on your laptop</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-center font-serif text-5xl md:text-6xl lg:text-[80px] leading-[0.98] tracking-[-0.02em] max-w-4xl mx-auto">
          <span className="gradient-text">Practice trading. Test strategies. </span>
          <span className="gradient-text-accent italic">Ask smarter questions.</span>
        </h1>

        {/* Subhead */}
        <p className="mt-8 max-w-2xl mx-auto text-center text-[17px] leading-relaxed text-[var(--text-secondary)]">
          A complete trading playground with live market data, backtesting, an AI coach that reads
          your trades, and an assistant that answers questions about any SEC filing with sources
          you can actually click.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#join-waitlist"
            className="btn-primary flex items-center gap-2 px-5 py-3 rounded-xl text-[14px]"
          >
            Join the waitlist
            <ArrowRight size={16} />
          </a>
          <a
            href="https://github.com/Open-Papertrade/Open-Papertrade"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary flex items-center gap-2 px-5 py-3 rounded-xl text-[14px]"
          >
            <Github size={16} />
            Star on GitHub
          </a>
        </div>

        {/* Meta line */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-mono text-[var(--text-dim)]">
          <span>No credit card</span>
          <span>·</span>
          <span>No sign-up wall</span>
          <span>·</span>
          <span>Under 15 min to set up</span>
        </div>

        {/* Big product video */}
        <div className="mt-16 mx-auto max-w-5xl">
          <FeatureVideo
            src="/videos/final_draft.mp4"
            alt="See Open Papertrade in action"
            glow
            allowAudio
          />
        </div>
      </div>
    </section>
  );
}
