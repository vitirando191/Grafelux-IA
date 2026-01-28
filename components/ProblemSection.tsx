
import React from 'react';
import { ShieldAlert, Percent, Users, TrendingDown } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const pitfalls = [
    {
      icon: <Percent className="text-purple-500" />,
      title: "Canibalismo de Lucro",
      description: "Você faz o trabalho duro. Eles levam 30% do bruto. Você está trabalhando para a plataforma, não para a sua família."
    },
    {
      icon: <Users className="text-purple-500" />,
      title: "Clientes Fantasmas",
      description: "Você não possui os dados. Se o app te banir amanhã, você tem zero canais para alcançar quem já comprou de você."
    },
    {
      icon: <TrendingDown className="text-purple-500" />,
      title: "Marca Comoditizada",
      description: "Nos apps, você é só uma miniatura ao lado do concorrente. Sem lealdade. Apenas uma guerra pelo menor preço."
    },
    {
      icon: <ShieldAlert className="text-purple-500" />,
      title: "Controle Zero",
      description: "O algoritmo deles decide seu destino. Uma avaliação injusta pode esconder seu negócio de milhares de pessoas."
    }
  ];

  return (
    <section id="problem" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">A Armadilha da "Conveniência"</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Os aplicativos de delivery não são seus parceiros. Eles são atravessadores que se enfiaram entre você e o seu lucro.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pitfalls.map((item, index) => (
            <div key={index} className="p-8 rounded-3xl bg-black border border-white/5 hover:border-purple-500/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
