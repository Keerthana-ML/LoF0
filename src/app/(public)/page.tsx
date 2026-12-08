import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { LazyStorySection } from "@/components/landing/LazyStorySection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PrivacyTrustSection } from "@/components/landing/PrivacyTrustSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { CommunityImpactSection } from "@/components/landing/CommunityImpactSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <LazyStorySection />
        <HowItWorksSection />
        <PrivacyTrustSection />
        <BenefitsSection />
        <CommunityImpactSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
