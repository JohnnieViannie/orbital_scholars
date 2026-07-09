import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyOrbitSection } from "@/components/home/WhyOrbitSection";
import { WhatWeOfferSection } from "@/components/home/WhatWeOfferSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { FeaturedUniversities } from "@/components/home/FeaturedUniversities";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <WhyOrbitSection />
      <WhatWeOfferSection />
      <DestinationsSection />
      <HowItWorksSection />
      <FeaturedUniversities />
      <CTASection />
    </Layout>
  );
};

export default Index;
