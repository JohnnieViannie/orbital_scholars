import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <DestinationsSection />
      <HowItWorksSection />
      <FeaturedUniversities />
      <CTASection />
    </Layout>
  );
};

export default Index;
