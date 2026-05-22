import React from 'react';
import ServicesGrid from '../components/ServicesGrid';
import { Shield, CheckCircle } from 'lucide-react';

const Services = () => {
  return (
    <div className="pt-24">
      <section className="bg-secondary py-20 border-b border-white/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">NOSSOS SERVIÇOS</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Oferecemos uma gama completa de soluções estéticas para o seu veículo, utilizando apenas os melhores produtos do mercado mundial.
          </p>
        </div>
      </section>
      
      <ServicesGrid />

      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="bg-primary/5 rounded-3xl p-12 border border-primary/20 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/3 flex justify-center">
              <Shield size={120} className="text-primary opacity-50" />
            </div>
            <div className="lg:w-2/3 space-y-6">
              <h2 className="text-3xl font-bold text-white">QUALIDADE GARANTIDA</h2>
              <p className="text-gray-400 leading-relaxed">
                Todos os nossos serviços de proteção (vitrificação e selantes) acompanham certificado de garantia e manual de cuidados posteriores para assegurar que seu investimento dure o máximo possível.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Garantia de até 5 anos em Vitrificação',
                  'Suporte pós-venda especializado',
                  'Acompanhamento periódico de manutenção',
                  'Produtos com nanotecnologia'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white text-sm font-medium">
                    <CheckCircle className="text-primary" size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
