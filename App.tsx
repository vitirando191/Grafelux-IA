
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { ROICalculator } from './components/ROICalculator';
import { ValueProp } from './components/ValueProp';
import { Services } from './components/Services';
import { SocialProof } from './components/SocialProof';
import { FAQ } from './components/FAQ';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <div className="fixed inset-0 pointer-events-none gradient-purple opacity-50 z-0"></div>
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <ProblemSection />
        <ROICalculator />
        <ValueProp />
        <Services />
        <SocialProof />
        <Pricing />
        <FAQ />
      </main>

      <Footer />

      {/* Floating WhatsApp CTA for Mobile */}
      <a 
        href="https://wa.me/yournumber" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-purple-600 p-4 rounded-full shadow-lg shadow-purple-900/40 hover:bg-purple-500 transition-all hover:scale-110 md:hidden flex items-center justify-center"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
    </div>
  );
};

export default App;
