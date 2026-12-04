const REASONS = [
  {
    title: "Pay once",
    body: "Self-hosted is ₹16,000, once, after a 14-day free trial. No subscription required.",
  },
  {
    title: "Your data stays with you",
    body: "Self-hosted, everything runs on your own machine. Nothing gets shipped to our servers.",
  },
  {
    title: "Fully customizable",
    body: "The whole codebase is open. Fork it, change it, add features. Every design choice is inspectable.",
  },
  {
    title: "Built to last",
    body: "AGPL-3.0 licensed, so hosted derivatives must stay open source. Can’t disappear or get bought out.",
  },
];

export default function WhyOpen() {
  return (
    <section id="principles" className="principles" aria-labelledby="principles-title">
      <div className="container">
        <h2 id="principles-title">Private, open, and yours forever.</h2>

        <ul className="principles__grid">
          {REASONS.map((r) => (
            <li key={r.title} className="principle">
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
