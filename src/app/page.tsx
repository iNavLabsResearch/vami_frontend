import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero";
import { StationStrip } from "@/components/station-strip";
import { ChartsSection } from "@/components/charts-section";
import { FeatureGridSection } from "@/components/feature-grid";
import { StepsSection } from "@/components/steps-section";
import { CallToActionSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <StationStrip />
        <ChartsSection />
        <FeatureGridSection />
        <StepsSection />
        <CallToActionSection />
      </main>
      <Footer />
    </div>
  );
}

