import { 
  Navbar, 
  HeroSection, 
  FeaturesBento, 
  InteractivePreview, 
  CollectorJourney, 
  SocialProofStats, 
  PricingSection, 
  FaqSection, 
  CtaBanner, 
  Footer 
} from '@/components/landing'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F5] text-[#181816] selection:bg-[#D96B27] selection:text-white flex flex-col">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Hero Section with Live Mockup */}
      <HeroSection />

      {/* Bento Grid Feature Overview */}
      <FeaturesBento />

      {/* Interactive Live Sandbox (GB Tracker, Aftermarket Radar, Vault Valuation, Switch Lab) */}
      <InteractivePreview />

      {/* The Collector Journey / 4-Step Roadmap */}
      <CollectorJourney />

      {/* Metrics, Stats & Enthusiast Testimonials */}
      <SocialProofStats />

      {/* Transparent Pricing */}
      <PricingSection />

      {/* Interactive FAQ Accordion */}
      <FaqSection />

      {/* High-Converting Bottom CTA */}
      <CtaBanner />

      {/* Comprehensive Footer */}
      <Footer />
    </main>
  )
}
