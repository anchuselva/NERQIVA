import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { LiveDemoSection } from './components/LiveDemoSection';
import { KpiManagementSection } from './components/KpiManagementSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SolutionsSection } from './components/SolutionsSection';
import { DecisionManagementSection } from './components/DecisionManagementSection';
import { ReportingSection } from './components/ReportingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SignInModal } from './components/SignInModal';

export function App() {
  const [signInOpen, setSignInOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#101629]">
      <Navbar onOpenSignIn={() => setSignInOpen(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <LiveDemoSection />
        <KpiManagementSection />
        <HowItWorksSection />
        <SolutionsSection />
        <DecisionManagementSection />
        <ReportingSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}

export default App;
