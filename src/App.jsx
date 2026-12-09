import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import InquirySection from './components/InquirySection';
import Footer from './components/Footer';

export default function App() {
  const [serviceSelection, setServiceSelection] = useState({
    name: 'Digital Marketing',
    seq: 0,
  });

  function handleSelectService(serviceName) {
    setServiceSelection((prev) => ({ name: serviceName, seq: prev.seq + 1 }));
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection onSelectService={handleSelectService} />
        <SkillsSection />
        <AboutSection />
        <PortfolioSection onSelectService={handleSelectService} />
        <InquirySection preselectedService={serviceSelection} />
      </main>
      <Footer />
    </div>
  );
}
