import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import HowItWorksSection from "../components/HowItWorksSection";
import FeaturesSection from "../components/FeaturesSection";
import PricingSection from "../components/PricingSection";
import TestimonialsSection from "../components/TestimonialsSection";
import TrustSection from "../components/TrustSection";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";
import { useAOS } from "../hooks/useAOS";

const Index = () => {
  useAOS();

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <TrustSection />
      <FAQSection />
      <ContactSection />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Index;
