import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PricingForm from "@/components/PricingForm";

export const metadata: Metadata = {
  title: "Pricing · Open Papertrade",
  description:
    "Open Papertrade is $20 a month in the cloud, or $99 once to self-host after a 14-day free trial. Pick a plan and join the waitlist.",
};

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="pricing" aria-labelledby="pricing-title">
          <div className="container">
            <div className="head">
              <h1 id="pricing-title" className="pricing__title">
                Two ways to run Open Papertrade.
              </h1>
              <p className="lead">
                A cloud subscription, or a one-time license for your own machine with a
                14&#8209;day free trial.
              </p>
            </div>
          </div>
        </section>
        <section className="pricing-form" aria-label="Choose a plan and join the waitlist">
          <div className="container">
            <PricingForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
