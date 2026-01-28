
import React from 'react';
import { Instagram, Linkedin, Twitter, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="pt-24 pb-12 px-6 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 mb-20">
          <div>
            <div className="text-3xl font-black mb-8 tracking-tighter">
              GRAFE<span className="text-purple-500">LUX</span>
            </div>
            <p className="text-white/40 text-lg max-w-md mb-8">
              O parceiro estratégico para negócios locais que se recusam a aceitar a dependência dos apps e margens baixas.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-purple-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-purple-600 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-purple-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="p-10 rounded-[40px] bg-gradient-to-br from-purple-600 to-purple-800 text-white">
            <h3 className="text-3xl font-black mb-4">Pronto para parar a sangria?</h3>
            <p className="mb-10 text-white/80">Agende uma conversa estratégica de 15 minutos. Sem compromisso. Sem enrolação. Apenas o plano que você precisa para retomar seu negócio.</p>
            <a 
              href="https://wa.me/yournumber" 
              className="inline-flex items-center gap-3 px-8 py-5 bg-black text-white rounded-2xl font-black hover:scale-105 transition-all"
            >
              <MessageCircle size={24} />
              FALAR NO WHATSAPP
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-xs font-medium uppercase tracking-widest text-white/20">
          <div>© {new Date().getFullYear()} GRAFELUX STRATEGY GROUP. TODOS OS DIREITOS RESERVADOS.</div>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
