import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import FeatureShowcase from "@/components/FeatureShowcase";
import WhyOpen from "@/components/WhyOpen";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <FeatureShowcase />
        <WhyOpen />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
