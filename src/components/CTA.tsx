import { ArrowRight, BookOpen } from "lucide-react";

export default function CTA() {
  return (
    <section id="get-started" className="relative py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[500px] glow-orange pointer-events-none" aria-hidden />
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif text-5xl md:text-6xl tracking-[-0.02em] gradient-text">
          Be first in line. <span className="gradient-text-accent italic">Risk-free.</span>
        </h2>
        <p className="mt-6 max-w-xl mx-auto text-[16px] leading-relaxed text-[var(--text-secondary)]">
          Join the waitlist and we&apos;ll email you the moment Open Papertrade launches. One
          notification, no spam.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#join-waitlist"
            className="btn-primary flex items-center gap-2 px-5 py-3 rounded-xl text-[14px]"
          >
            Join the waitlist
            <ArrowRight size={16} />
          </a>
          <a
            href="https://open-papertrade.gitbook.io/docs/"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary flex items-center gap-2 px-5 py-3 rounded-xl text-[14px]"
          >
            <BookOpen size={16} />
            Read the docs
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-mono text-[var(--text-dim)]">
          <span>Free forever</span>
          <span>·</span>
          <span>No credit card</span>
          <span>·</span>
          <span>Runs on your laptop</span>
          <span>·</span>
          <span>Open source</span>
        </div>
      </div>
    </section>
  );
}
