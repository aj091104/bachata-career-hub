import Navbar from "@/components/careers/Navbar";
import HeroSection from "@/components/careers/HeroSection";
import WhyBachattSection from "@/components/careers/WhyBachattSection";
import CultureSection from "@/components/careers/CultureSection";
import PerksSection from "@/components/careers/PerksSection";
import OpenRolesSection from "@/components/careers/OpenRolesSection";
import CTASection from "@/components/careers/CTASection";
import Footer from "@/components/careers/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WhyBachattSection />
      <CultureSection />
      <PerksSection />
      <OpenRolesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
