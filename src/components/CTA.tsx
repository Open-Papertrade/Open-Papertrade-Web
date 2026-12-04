import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function CTA() {
  return (
    <section id="get-started" className="close" aria-labelledby="close-title">
      <div className="container close__grid">
        <h2 id="close-title" className="close__title">
          Be first in line.
          <br />
          Risk-free.
        </h2>

        <div className="close__side">
          <p className="lead">
            Join the waitlist and we’ll email you the moment Open Papertrade launches. One
            notification, no spam.
          </p>
          <div className="close__actions">
            <Link href="/pricing" className="btn btn--primary">
              Join the waitlist
            </Link>
            <a
              href="https://open-papertrade.gitbook.io/docs/"
              target="_blank"
              rel="noreferrer"
              className="btn btn--quiet"
            >
              <BookOpen size={18} aria-hidden="true" />
              Read the docs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
