
import React from 'react';
import { ArrowRight, AlertTriangle } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-8">
          <AlertTriangle size={14} />
          Seu lucro está escorrendo pelo ralo
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
          Pare de <span className="text-purple-500">Alugar</span> Seus <br className="hidden md:block" />
          Próprios Clientes.
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12 leading-relaxed">
          Enquanto os apps de delivery abocanham 30% do seu faturamento e sequestram seus dados, nós construímos o seu império. Retome suas margens, sua marca e seu negócio.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="group w-full md:w-auto px-8 py-5 bg-purple-600 text-white rounded-2xl text-lg font-black hover:bg-purple-700 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-purple-900/40 transform hover:scale-105">
            ESTANCAR O PREJUÍZO
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full md:w-auto px-8 py-5 bg-white/5 text-white/80 rounded-2xl text-lg font-bold hover:bg-white/10 transition-all border border-white/10">
            Descubra Como Fazemos
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-bold">+150%</span>
            <span className="text-xs uppercase tracking-widest">Vendas Diretas</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-bold">-30%</span>
            <span className="text-xs uppercase tracking-widest">Taxas de App</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-bold">100%</span>
            <span className="text-xs uppercase tracking-widest">Dono dos Dados</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-4xl font-bold">24/7</span>
            <span className="text-xs uppercase tracking-widest">Acesso ao Cliente</span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
};
