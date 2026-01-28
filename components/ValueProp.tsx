
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const ValueProp: React.FC = () => {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">
            O Método Grafelux <br />
            <span className="text-purple-500 italic font-medium tracking-normal">Direto ao Comprador</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 leading-relaxed">
            Nós não apenas rodamos anúncios. Criamos um ecossistema proprietário onde seus clientes falam diretamente com você via WhatsApp e Pedidos Diretos. 
          </p>
          
          <div className="space-y-6">
            {[
              "Domine sua própria lista e banco de dados CRM",
              "Aumente as margens de lucro em 15% - 35% instantaneamente",
              "Tráfego local hiper-segmentado que busca a SUA marca",
              "Motion design que te posiciona como líder de mercado"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-purple-500" />
                </div>
                <span className="font-medium text-white/90">{text}</span>
              </div>
            ))}
          </div>

          <button className="mt-12 px-10 py-5 bg-white text-black rounded-2xl font-black hover:bg-purple-500 hover:text-white transition-all transform hover:translate-x-2">
            CONQUISTE SUA INDEPENDÊNCIA
          </button>
        </div>

        <div className="relative">
          <div className="aspect-square bg-gradient-to-br from-purple-900/40 to-black rounded-[40px] border border-white/10 p-4 flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/800/800')] opacity-30 mix-blend-overlay"></div>
             <div className="relative z-10 text-center p-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl">
                <div className="text-5xl font-black text-purple-500 mb-2">3.2x</div>
                <div className="text-sm uppercase tracking-widest text-white/60 mb-6">Média de ROI para Clientes</div>
                <div className="flex justify-center -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/100/100?random=${i}`} className="w-12 h-12 rounded-full border-2 border-black" />
                  ))}
                  <div className="w-12 h-12 rounded-full bg-purple-600 border-2 border-black flex items-center justify-center text-xs font-bold">+24</div>
                </div>
                <p className="mt-4 text-xs italic text-white/40">"Saímos dos apps e nunca olhamos para trás."</p>
             </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-purple-600/30 blur-[100px] rounded-full pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};
