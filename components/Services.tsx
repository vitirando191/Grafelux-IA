
import React from 'react';
import { Smartphone, Target, Video, MessageSquare } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Autoridade Social",
      description: "Gestão completa. Transformamos seu Instagram em uma vitrine de conversão, não um cemitério de fotos de banco de imagem."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Aquisição Paga",
      description: "Anúncios no Google e Meta Ads criados para levar clientes direto ao seu WhatsApp. Vendas previsíveis, todo dia."
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Criativos de Alto Impacto",
      description: "Edição de vídeo e motion design de nível cinematográfico que para o scroll e exige atenção imediata."
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Funil Direto",
      description: "Estratégia e automação para ignorar os apps de delivery. Direcione o tráfego para seus próprios canais de venda."
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Soluções Estratégicas.</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">Sem métricas de vaidade. Apenas ferramentas reais para você dominar o seu mercado local.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group flex flex-col md:flex-row gap-8 p-10 rounded-[32px] bg-white/[0.03] border border-white/5 hover:border-purple-500/40 transition-all cursor-default">
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-purple-500 group-hover:bg-purple-600 group-hover:text-white transition-all">
                {service.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
