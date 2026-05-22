import React from 'react';
import { ShieldCheck, Droplets, Sparkles, Wind, Lightbulb } from 'lucide-react';

const services = [
  {
    title: 'Polimento Técnico',
    description: 'Remoção de riscos superficiais e devolução do brilho original com acabamento espelhado.',
    icon: Sparkles,
  },
  {
    title: 'Vitrificação de Pintura',
    description: 'Proteção cerâmica de alta durabilidade contra raios UV, fezes de pássaros e riscos leves.',
    icon: ShieldCheck,
  },
  {
    title: 'Higienização Interna',
    description: 'Limpeza profunda de estofados, teto e carpetes, eliminando fungos e bactérias.',
    icon: Wind,
  },
  {
    title: 'Limpeza Detalhada',
    description: 'Cuidado minucioso em cada detalhe, incluindo caixa de rodas e motor.',
    icon: Droplets,
  },
  {
    title: 'Restauração de Faróis',
    description: 'Recuperação da transparência e luminosidade dos faróis amarelados ou foscos.',
    icon: Lightbulb,
  },
  {
    title: 'Proteção de Plásticos',
    description: 'Revitalização e proteção de partes plásticas e borrachas contra o ressecamento.',
    icon: ShieldCheck,
  },
];

const ServicesGrid = () => {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Excelência em cada detalhe</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">NOSSOS SERVIÇOS</h3>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-secondary p-8 rounded-3xl border border-white/5 hover:border-primary/50 transition-all group cursor-default"
            >
              <div className="bg-black p-4 rounded-2xl w-fit mb-6 group-hover:bg-primary transition-colors">
                <service.icon className="text-primary group-hover:text-white w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <a 
                href="https://wa.me/5511993287447"
                className="text-primary text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all"
              >
                SAIBA MAIS <ShieldCheck size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
