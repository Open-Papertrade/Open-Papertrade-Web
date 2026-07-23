import { Github, Twitter, BookOpen } from "lucide-react";

const LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Principles", href: "#principles" },
    { label: "FAQ", href: "#faq" },
  ],
  Developers: [
    { label: "GitHub", href: "https://github.com/Open-Papertrade/Open-Papertrade", external: true },
    { label: "Documentation", href: "https://open-papertrade.gitbook.io/docs/", external: true },
    { label: "Contributing", href: "https://github.com/Open-Papertrade/Open-Papertrade/blob/main/CONTRIBUTING.md", external: true },
    { label: "License (AGPL-3.0)", href: "https://github.com/Open-Papertrade/Open-Papertrade/blob/main/LICENSE", external: true },
  ],
  Community: [
    { label: "Discussions", href: "https://github.com/Open-Papertrade/Open-Papertrade/discussions", external: true },
    { label: "Report an issue", href: "https://github.com/Open-Papertrade/Open-Papertrade/issues/new", external: true },
    { label: "Sponsor", href: "https://github.com/sponsors/Open-Papertrade", external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-primary)]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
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
            </div>
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-sm">
              An applied-AI trading lab. Paper trading on live market data, strategy backtesting,
              LLM behavioral coaching, and an agentic RAG analyst over SEC filings.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialIcon href="https://github.com/Open-Papertrade/Open-Papertrade" icon={Github} label="GitHub" />
              <SocialIcon href="https://twitter.com/" icon={Twitter} label="Twitter" />
              <SocialIcon href="https://open-papertrade.gitbook.io/docs/" icon={BookOpen} label="Docs" />
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-4">
                {heading}
              </div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={"external" in link && link.external ? "_blank" : undefined}
                      rel={"external" in link && link.external ? "noreferrer" : undefined}
                      className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-[var(--border-primary)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[var(--text-muted)]">
            © {new Date().getFullYear()} Open Papertrade. Released under AGPL-3.0.
          </p>
          <p className="text-[11px] text-[var(--text-dim)] max-w-xl">
            <span className="text-[var(--text-muted)]">Disclaimer.</span> For educational and
            research purposes only. Not financial advice. All trades simulated; no real capital at
            risk. LLM outputs may be incorrect and must be verified against primary sources.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Github;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-lg border border-[var(--border-primary)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--text-dim)] transition-colors"
    >
      <Icon size={15} />
    </a>
  );
}
