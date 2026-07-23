"use client";

import { useEffect, useState } from "react";
import { Github, ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "See it in action", href: "#showcase" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[var(--bg-primary)]/70 border-b border-[var(--border-primary)]"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <img
            src="/logo.png"
            alt="Open Papertrade"
            width={32}
            height={32}
            className="shrink-0"
          />
          <div className="flex items-center gap-1 font-mono text-[13px] tracking-[1px]">
            <span className="text-[var(--text-primary)]">OPEN</span>
            <span className="text-[var(--accent-primary)] font-bold">PAPERTRADE</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Open-Papertrade/Open-Papertrade"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors px-3 py-2 rounded-lg hover:bg-[var(--bg-hover)]"
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
          <a
            href="#join-waitlist"
            className="btn-primary flex items-center gap-1.5 text-[13px] px-4 py-2 rounded-lg"
          >
            Join waitlist
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
