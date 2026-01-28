
import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingDown, ArrowRight } from 'lucide-react';

export const ROICalculator: React.FC = () => {
  const [revenue, setRevenue] = useState<number>(5000);
  const [commission, setCommission] = useState<number>(27);
  const [lostMonthly, setLostMonthly] = useState<number>(0);
  const [lostYearly, setLostYearly] = useState<number>(0);

  useEffect(() => {
    const monthly = (revenue * commission) / 100;
    setLostMonthly(monthly);
    setLostYearly(monthly * 12);
  }, [revenue, commission]);

  return (
    <section id="calculator" className="py-24 px-6 bg-purple-900/10 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Calcule o Prejuízo</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Números não mentem. Veja exatamente quanto a sua "parceria" com os apps custa ao seu bolso todo ano.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-[40px] border border-white/10">
          <div className="space-y-10">
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest text-white/40 mb-4">
                Faturamento Mensal nos Apps (R$)
              </label>
              <input 
                type="range" 
                min="1000" 
                max="50000" 
                step="500"
                value={revenue} 
                onChange={(e) => setRevenue(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="mt-4 text-3xl font-black text-white">R$ {revenue.toLocaleString('pt-BR')}</div>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-widest text-white/40 mb-4">
                Comissão Média do App (%)
              </label>
              <input 
                type="range" 
                min="15" 
                max="35" 
                value={commission} 
                onChange={(e) => setCommission(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="mt-4 text-3xl font-black text-white">{commission}%</div>
            </div>
          </div>

          <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-widest mb-6">
              <TrendingDown size={12} />
              Perda Anual de Lucro
            </div>
            
            <div className="text-6xl md:text-7xl font-black text-red-500 mb-4">
              R$ {lostYearly.toLocaleString('pt-BR')}
            </div>
            <p className="text-white/40 mb-8 max-w-[250px] mx-auto text-sm">
              Este é o dinheiro que você está entregando de graça para as plataformas só para acessar <b>seus próprios clientes</b>.
            </p>

            <button className="w-full group flex items-center justify-center gap-3 py-5 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black transition-all shadow-xl shadow-purple-900/20">
              QUERO MEU DINHEIRO DE VOLTA
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Visual noise/background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:20px_20px]"></div>
    </section>
  );
};
