import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1601362840469-51e4d8d59085?auto=format&fit=crop&q=80&w=800" 
              alt="Professional car detailing"
              className="rounded-3xl shadow-2xl relative z-10 w-full"
            />
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl z-20 hidden md:block">
              <p className="text-4xl font-black text-white">10+</p>
              <p className="text-white/80 text-xs font-bold uppercase tracking-widest">Anos de Experiência</p>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Quem Somos</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                PAIXÃO POR CARROS, <br />
                <span className="text-primary">OBSESSÃO POR DETALHES.</span>
              </h3>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Na TH Estética Automotiva, não apenas limpamos carros; nós restauramos o orgulho de dirigir. Localizados em Mauá, nossa missão é oferecer o que há de mais moderno em tecnologia e produtos para estética veicular.
            </p>

            <ul className="space-y-4">
              {[
                'Produtos biodegradáveis de alta performance',
                'Equipe treinada e certificada',
                'Ambiente seguro e monitorado',
                'Atendimento personalizado com hora marcada'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 className="text-primary" size={20} />
                  {item}
                </li>
              ))}
            </ul>

            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl shadow-primary/20 transition-all">
              CONHECER NOSSA ESTRUTURA
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
