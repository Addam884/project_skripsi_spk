import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import QuoteSection from "@/components/sections/QuoteSection";
import CareerIndex from "@/components/sections/CareerIndex";
import CriteriaSection from "@/components/sections/CriteriaSection";
import HowItWorks from "@/components/sections/HowItWorks";
import CtaAndFooter from "@/components/sections/CtaAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <Hero />
        <QuoteSection />
        <CareerIndex />
        <CriteriaSection />
        <HowItWorks />
        <CtaAndFooter />
      </main>
    </div>
  );
}