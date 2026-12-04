import { Github, Twitter, BookOpen } from "lucide-react";

const LINKS = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Principles", href: "/#principles" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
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
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="/" className="footer__brand" aria-label="Open Papertrade home">
            <img src="/logo.png" alt="" width={28} height={28} className="nav__logo" />
            <span className="wordmark" aria-hidden="true">
              <span>OPEN</span>
              <span className="wordmark__accent">PAPERTRADE</span>
            </span>
          </a>
          <p className="footer__blurb">
            An applied-AI trading lab. Paper trading on live market data, strategy backtesting,
            LLM behavioral coaching, and an agentic RAG analyst over SEC filings.
          </p>
          <div className="footer__social">
            <SocialIcon href="https://github.com/Open-Papertrade/Open-Papertrade" icon={Github} label="GitHub" />
            <SocialIcon href="https://twitter.com/" icon={Twitter} label="Twitter" />
            <SocialIcon href="https://open-papertrade.gitbook.io/docs/" icon={BookOpen} label="Docs" />
          </div>
        </div>

        <nav className="footer__index" aria-label="Footer">
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading} className="footer__row">
              <p className="footer__label" id={`footer-${heading.toLowerCase()}`}>
                {heading}
              </p>
              <ul className="footer__links" aria-labelledby={`footer-${heading.toLowerCase()}`}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={"external" in link && link.external ? "_blank" : undefined}
                      rel={"external" in link && link.external ? "noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__legal">
          <p>
            © {new Date().getFullYear()} Open Papertrade. Released under AGPL-3.0.
          </p>
          <p className="footer__disclaimer">
            <b>Disclaimer.</b> For educational and research purposes only. Not financial advice.
            All trades simulated; no real capital at risk. LLM outputs may be incorrect and must be
            verified against primary sources.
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
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="social">
      <Icon size={18} aria-hidden="true" />
    </a>
  );
}
