
import React from 'react';
import { Quote } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section id="results" className="py-24 px-6 relative overflow-hidden">
       <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-16">Resultados Reais</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Ricardo Oliveira",
              business: "Pizzaria Donatello",
              quote: "Estávamos perdendo R$ 4k por mês em comissões. Em 60 dias, a Grafelux migrou 80% dos pedidos para o WhatsApp. Mudou o jogo.",
              metric: "+42% de Lucro"
            },
            {
              name: "Mariana Santos",
              business: "Ateliê das Flores",
              quote: "Os vídeos que eles produziram nos fizeram parecer 10x maiores do que somos. Nossos anúncios finalmente deram lucro.",
              metric: "3.5x ROAS"
            },
            {
              name: "Felipe Almeida",
              business: "Aliança Auto Center",
              quote: "Sem papo corporativo, apenas resultados. Eles cuidaram de tudo, dos anúncios à jornada do cliente. Recomendo muito.",
              metric: "250 Leads/mês"
            }
          ].map((t, i) => (
            <div key={i} className="p-10 rounded-[40px] bg-white/[0.02] border border-white/5 flex flex-col justify-between">
              <div>
                <Quote className="text-purple-500 mb-6" size={40} />
                <p className="text-lg text-white/80 italic mb-10 leading-relaxed">"{t.quote}"</p>
              </div>
              <div>
                <div className="font-bold text-xl">{t.name}</div>
                <div className="text-sm text-white/40 mb-4">{t.business}</div>
                <div className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-xs font-black uppercase tracking-widest border border-purple-500/20">
                  {t.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Background blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 blur-[150px] -z-10"></div>
    </section>
  );
};
