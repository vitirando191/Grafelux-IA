
import React from 'react';
import { Zap, Crown } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Investimento, não Custo.</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Nós não trabalhamos por pouco. Trabalhamos para parceiros que entendem valor. Escolha seu nível de dominância.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Base Plan */}
          <div className="p-10 rounded-[40px] bg-black border border-white/5 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-8">
              <Zap className="text-white/40" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Estrutura Base</h3>
            <div className="text-4xl font-black mb-6 text-white">R$ 4.900<span className="text-sm font-medium text-white/40">/mês</span></div>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="text-white/60 text-sm">Gestão de Presença Social</li>
              <li className="text-white/60 text-sm">Funil de Pedido Direto</li>
              <li className="text-white/60 text-sm">Gestão de Tráfego Meta Ads</li>
              <li className="text-white/60 text-sm">Motion Criativo Mensal</li>
            </ul>
            <button className="w-full py-5 rounded-2xl border border-white/20 text-white font-bold hover:bg-white hover:text-black transition-all">QUERO ESTE</button>
          </div>

          {/* Premium Plan */}
          <div className="p-10 rounded-[40px] bg-purple-600 border border-purple-400/20 flex flex-col scale-105 shadow-2xl shadow-purple-900/50">
            <div className="inline-block self-start px-4 py-1.5 rounded-full bg-black text-white text-[10px] font-black uppercase tracking-widest mb-6">MAIS PROCURADO</div>
            <h3 className="text-2xl font-bold mb-2 text-white">Dominador de Mercado</h3>
            <div className="text-4xl font-black mb-6 text-white">R$ 8.900<span className="text-sm font-medium text-white/70">/mês</span></div>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="text-white/90 font-medium text-sm">Tudo do Plano Base</li>
              <li className="text-white/90 font-medium text-sm">Google Ads (Rede de Pesquisa)</li>
              <li className="text-white/90 font-medium text-sm">2x Criativos de Motion Design</li>
              <li className="text-white/90 font-medium text-sm">Integração de CRM Customizado</li>
              <li className="text-white/90 font-medium text-sm">Reuniões de Crescimento Quinzenais</li>
            </ul>
            <button className="w-full py-5 rounded-2xl bg-black text-white font-black hover:bg-white hover:text-black transition-all shadow-xl">RESERVAR VAGA</button>
          </div>

          {/* Enterprise Plan */}
          <div className="p-10 rounded-[40px] bg-black border border-white/5 flex flex-col">
             <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-8">
              <Crown className="text-purple-500" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Enterprise / Custom</h3>
            <div className="text-2xl font-black mb-6 text-white italic">Sob Consulta</div>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="text-white/60 text-sm">Estratégia Multi-unidades</li>
              <li className="text-white/60 text-sm">Desenvolvimento de Tecnologia</li>
              <li className="text-white/60 text-sm">Consultoria de CMO Fractional</li>
              <li className="text-white/60 text-sm">Suporte Criativo Ilimitado</li>
            </ul>
            <button className="w-full py-5 rounded-2xl border border-white/20 text-white font-bold hover:bg-white hover:text-black transition-all">CONSULTAR</button>
          </div>
        </div>
        
        <p className="text-center mt-12 text-white/30 text-sm italic">
          * Verba de anúncios não inclusa. Compromisso mínimo de 3 meses. Trabalhamos com apenas 5 novos clientes por mês.
        </p>
      </div>
    </section>
  );
};
