import React from 'react';
import AboutSection from '../components/AboutSection';
import Testimonials from '../components/Testimonials';

const About = () => {
  return (
    <div className="pt-24">
      <section className="bg-black py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            A TH <span className="text-primary">ESTÉTICA</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Desde 2016 transformando a estética automotiva em Mauá com dedicação, técnica e paixão por carros.
          </p>
        </div>
      </section>

      <AboutSection />

      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white uppercase tracking-tighter">Nossa Filosofia</h2>
              <p className="text-gray-400 leading-relaxed">
                Acreditamos que cada carro conta uma história e merece ser tratado como único. Nosso processo de detalhamento não é apenas sobre limpeza, é sobre preservação e valorização do seu patrimônio.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Investimos constantemente em novos equipamentos e treinamentos para trazer as tendências globais de detailing diretamente para Mauá.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1621905235277-226848773e20?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-48 w-full object-cover" alt="Detailing 1" />
                <img src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 w-full object-cover" alt="Detailing 2" />
              </div>
              <div className="space-y-4 pt-8">
                <img src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 w-full object-cover" alt="Detailing 3" />
                <img src="https://images.unsplash.com/photo-1601362840469-51e4d8d59085?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-48 w-full object-cover" alt="Detailing 4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default About;
