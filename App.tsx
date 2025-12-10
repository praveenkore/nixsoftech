import React from 'react';
import { Header } from './components/Header';
import { AboutSection } from './components/AboutSection';
import { VerticalsSection } from './components/VerticalsSection';
import { TechStackSection } from './components/TechStackSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <main>
        <AboutSection />
        <VerticalsSection />
        <TechStackSection />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;