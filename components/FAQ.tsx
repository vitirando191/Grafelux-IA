
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Não é mais fácil continuar apenas nos aplicativos?",
      a: "Mais fácil para quem? Mais fácil para os apps levarem 30% do seu faturamento? Nós tornamos o 'controle do seu próprio tráfego' tão automatizado quanto os apps, mas o dinheiro fica no seu bolso."
    },
    {
      q: "Quanto tempo para ver os resultados?",
      a: "Campanhas de pedidos diretos costumam mostrar ROI positivo nos primeiros 21 a 30 dias. A construção de marca leva mais tempo, mas o aumento na receita é quase imediato."
    },
    {
      q: "Não tenho tempo para gerenciar pedidos no WhatsApp.",
      a: "É por isso que ajudamos você a configurar sistemas e respostas automáticas simples. Você já lida com pedidos hoje—nós apenas mudamos onde eles chegam e quanto lucro você mantém."
    },
    {
      q: "Preciso de um orçamento gigante para anúncios?",
      a: "Não. Focamos em segmentação hiper-local. Muitas vezes, R$ 30 a R$ 50 por dia já são suficientes para mudar significativamente os resultados de um restaurante ou prestador de serviço local."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-16">Objeções Respondidas.</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold md:text-lg">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-purple-500" /> : <ChevronDown />}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 text-white/50 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
