import Link from "next/link";
import { Github } from "lucide-react";
import FeatureVideo from "./FeatureVideo";
import AndroidAppButton from "./AndroidAppButton";

export default function Hero() {
  return (
    <>
      {/* The film's poster is the first-screen picture; fetch it early (hoisted to <head>). */}
      <link rel="preload" as="image" href="/posters/final-draft.webp" fetchPriority="high" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <h1 id="hero-title" className="hero__title">
            Practice trading.
            <br />
            Test strategies.
            <br />
            Ask smarter questions.
          </h1>

          <div className="hero__side">
            <p className="lead hero__lead">
              Live market data, backtesting, an AI coach, and SEC filing answers with sources you
              can actually click.
            </p>

            <div className="hero__actions">
              <Link href="/pricing" className="btn btn--primary">
                Join the waitlist
              </Link>
              <AndroidAppButton />
              <a
                href="https://github.com/Open-Papertrade/Open-Papertrade"
                target="_blank"
                rel="noreferrer"
                className="btn btn--quiet"
              >
                <Github size={18} aria-hidden="true" />
                Star on GitHub
              </a>
            </div>

            <p className="hero__terms">
              Open source under AGPL-3.0. Runs on your laptop. Under 15&nbsp;min to set up.
            </p>
          </div>
        </div>
      </section>

      <section className="film" aria-label="Open Papertrade launch film">
        <div className="container">
          <FeatureVideo
            src="/videos/final_draft.mp4#t=18.4"
            poster="/posters/final-draft.webp"
            alt="See Open Papertrade in action"
            allowAudio
          />
        </div>
      </section>
    </>
  );
}
