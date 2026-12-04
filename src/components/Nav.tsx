"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Github } from "lucide-react";

// Section links carry the home path so they work from /pricing too.
const LINKS = [
  { label: "Features", href: "/#features" },
  { label: "See it in action", href: "/#showcase" },
  { label: "FAQ", href: "/#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const onPricing = pathname === "/pricing";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Old links to the waitlist dialog (#join-waitlist) now open the pricing page.
  useEffect(() => {
    if (window.location.hash === "#join-waitlist") router.replace("/pricing");
  }, [router]);

  // Once the hero's own waitlist button has scrolled under the bar, the bar's
  // link takes over as the filled action, so every screen keeps one.
  useEffect(() => {
    const target = document.querySelector(".hero__actions");
    if (!target) return;
    const io = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="container nav__bar">
        <Link href="/" className="nav__brand" aria-label="Open Papertrade home">
          <img src="/logo.png" alt="" width={28} height={28} className="nav__logo" />
          <span className="wordmark" aria-hidden="true">
            <span>OPEN</span>
            <span className="wordmark__accent">PAPERTRADE</span>
          </span>
        </Link>

        <div className="nav__menu">
          <nav className="nav__links" aria-label="Sections">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="https://github.com/Open-Papertrade/Open-Papertrade"
            target="_blank"
            rel="noreferrer"
            className="nav__link"
          >
            <Github size={16} aria-hidden="true" />
            GitHub
          </a>
          <Link
            href={onPricing ? "#plans" : "/pricing"}
            aria-current={onPricing ? "page" : undefined}
            className={`btn btn--sm ${pastHero ? "btn--primary" : "btn--quiet"}`}
          >
            Join waitlist
          </Link>
        </div>
      </div>
    </header>
  );
}
