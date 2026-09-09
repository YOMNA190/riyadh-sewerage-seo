import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import StickyFABs from "@/components/StickyFABs";
import HeroSection from "@/sections/HeroSection";
import ServicesSection from "@/sections/ServicesSection";
import WhyUsSection from "@/sections/WhyUsSection";
import ReviewsSection from "@/sections/ReviewsSection";
import NeighborhoodsSection from "@/sections/NeighborhoodsSection";
import FAQSection from "@/sections/FAQSection";
import DashboardSection from "@/sections/DashboardSection";
import Footer from "@/sections/Footer";
import CallToActionModal from "@/components/CallToActionModal";

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-dark)" }}>
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyUsSection />
        <ReviewsSection />
        <NeighborhoodsSection />
        <FAQSection />
        <DashboardSection />
      </main>
      <Footer />
      <StickyFABs />
      <CallToActionModal />
    </div>
  );
}
