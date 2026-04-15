import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import TechStackSection from "@/components/TechStackSection";
import DemoSection from "@/components/DemoSection";
import OutcomesSection from "@/components/OutcomesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ArchitectureSection />
      <TechStackSection />
      <DemoSection />
      <OutcomesSection />
      <Footer />
    </div>
  );
};

export default Index;
