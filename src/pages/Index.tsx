import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesPreview from "@/components/ServicesPreview";
import GalleryPreview from "@/components/GalleryPreview";
import PackagesSection from "@/components/PackagesSection";
import HowToBook from "@/components/HowToBook";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesPreview />
      <GalleryPreview />
      <PackagesSection />
      <HowToBook />
      <TestimonialsSection />
      <LocationSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
