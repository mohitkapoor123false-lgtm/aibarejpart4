// app/page.tsx
import Navbar from '@/components/Navbar';
import SideDotNavigation from '@/components/SideDotNavigation';
import Hero from '@/components/Hero';
import ClientSection from '@/components/ClientSection';
import ClientShowcaseModal from '@/components/ClientShowcaseModal';
import AiAuditTool from '@/components/AiAuditTool';
import IndustriesSection from '@/components/IndustriesSection';
import ServicesSection from '@/components/ServicesSection';
import PortfolioSection from '@/components/PortfolioSection';
import DeliverablesChecklist from '@/components/DeliverablesChecklist';
import TechStackSection from '@/components/TechStackSection';
import ProcessSection from '@/components/ProcessSection';
import CompanyStory from '@/components/CompanyStory';
import CultureSection from '@/components/CultureSection';
import ComparisonSection from '@/components/ComparisonSection';
import DirectFounderCall from '@/components/DirectFounderCall';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogInsights from '@/components/BlogInsights';
import FAQSection from '@/components/FAQSection';
import ContactForm from '@/components/ContactForm';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ConsultationModal from '@/components/ConsultationModal';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-blue-600 selection:text-white transition-colors">
      <Navbar />
      <SideDotNavigation />
      <Hero />
      <ClientSection />
      <ClientShowcaseModal />
      <AiAuditTool />
      <IndustriesSection />
      <ServicesSection />
      <PortfolioSection />
      <DeliverablesChecklist />
      <TechStackSection />
      <ProcessSection />
      <CompanyStory />
      <CultureSection />
      <ComparisonSection />
      <DirectFounderCall />
      <PricingSection />
      <TestimonialsSection />
      <BlogInsights />
      <FAQSection />
      <ContactForm />
      <FloatingWhatsApp />
      <ConsultationModal />

      <footer className="py-12 bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Al Barej Technologies Pvt. Ltd. All rights reserved.</p>
          <p className="font-mono">Engineered with Next.js 15, TypeScript & Tailwind CSS</p>
        </div>
      </footer>
    </main>
  );
}
