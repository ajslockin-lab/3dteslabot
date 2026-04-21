import { HeroSection } from "@/components/demo";
import { SpecsSection } from "@/components/specs";
import { FeaturesSection } from "@/components/features";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <HeroSection />
      <SpecsSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
