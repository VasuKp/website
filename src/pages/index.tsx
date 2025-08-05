import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import IntelliTechCTA from "@/components/IntelliTechCTA";
import CyberResilienceSection from "@/components/CyberResilienceSection";
import IndustriesTargetedSection from "@/components/IndustriesTargetedSection";
import IndustriesGridSection from "@/components/IndustriesGridSection";
import TopThreatsSection from '../components/TopThreatsSection';
import { Logos3 } from '@/components/ui/logos3';
import IndustryPartners from '@/components/IndustryPartners';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <IndustryPartners />
      <IntelliTechCTA />  
      <CyberResilienceSection />
      <IndustriesTargetedSection />
      <IndustriesGridSection /> 
      <TopThreatsSection />
      <Logos3 />
      
      <FAQSection />
      <Footer />
    </>
  );
}
