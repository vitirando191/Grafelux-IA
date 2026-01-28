
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-[100] bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-black tracking-tighter text-white cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          GRAFE<span className="text-purple-500">LUX</span>
        </div>

        <div className="hidden lg:flex space-x-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
          <button onClick={() => scrollToSection('problem')} className="hover:text-purple-400 transition-colors">O Problema</button>
          <button onClick={() => scrollToSection('calculator')} className="hover:text-purple-400 transition-colors">Calculadora de Perda</button>
          <button onClick={() => scrollToSection('services')} className="hover:text-purple-400 transition-colors">Soluções</button>
          <button onClick={() => scrollToSection('results')} className="hover:text-purple-400 transition-colors">Resultados</button>
          <button onClick={() => scrollToSection('pricing')} className="hover:text-purple-400 transition-colors">Investimento</button>
        </div>

        <div className="hidden md:block">
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-xs font-black tracking-widest hover:bg-purple-700 transition-all shadow-lg shadow-purple-900/20 uppercase"
          >
            Análise Gratuita
          </button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-black z-[90] px-6 py-12 flex flex-col space-y-8 animate-in fade-in slide-in-from-top-4">
          <button onClick={() => scrollToSection('problem')} className="text-3xl font-black text-left uppercase">O Problema</button>
          <button onClick={() => scrollToSection('calculator')} className="text-3xl font-black text-left uppercase">Calculadora</button>
          <button onClick={() => scrollToSection('services')} className="text-3xl font-black text-left uppercase">Soluções</button>
          <button onClick={() => scrollToSection('results')} className="text-3xl font-black text-left uppercase">Resultados</button>
          <button onClick={() => scrollToSection('pricing')} className="text-3xl font-black text-left uppercase">Planos</button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="w-full py-5 bg-purple-600 text-white rounded-2xl text-xl font-black uppercase tracking-widest shadow-xl"
          >
            Falar com Especialista
          </button>
        </div>
      )}
    </nav>
  );
};
