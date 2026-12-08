import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { AreasOfWorkSection } from "@/components/AreasOfWorkSection";
import { HigherDeeperWiderSection } from "@/components/HigherDeeperWiderSection";
import { ExploreAurovilleSection } from "@/components/ExploreAurovilleSection";
import { SaiierUnfoldsSection } from "@/components/SaiierUnfoldsSection";
import { InsightsSection } from "@/components/InsightsSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <AreasOfWorkSection />
        <HigherDeeperWiderSection />
        <ExploreAurovilleSection />
        <SaiierUnfoldsSection />
        <InsightsSection />
      </main>
      <Footer />
    </>
  );
}
