import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury car detailing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-2 bg-white/10 w-fit px-4 py-1 rounded-full border border-white/20 backdrop-blur-sm">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              61 Avaliações 5 Estrelas
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter">
            SEU CARRO COM O <br />
            <span className="text-primary">BRILHO DE UM ZERO.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed">
            Especialistas em estética automotiva premium em Mauá. Proteção, renovação e cuidado minucioso para o seu veículo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="https://wa.me/5511993287447"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all hover:gap-4 shadow-xl shadow-primary/20"
            >
              AGENDAR AGORA <ArrowRight size={20} />
            </a>
            <button className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full text-lg font-bold border border-white/10 backdrop-blur-sm transition-colors">
              NOSSOS SERVIÇOS
            </button>
          </div>
        </div>
      </div>

      {/* Stats (Desktop Only) */}
      <div className="absolute bottom-12 right-12 hidden lg:flex gap-12">
        <div className="text-right">
          <p className="text-3xl font-bold text-white">2.5k+</p>
          <p className="text-gray-400 text-sm">Carros Atendidos</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-primary">100%</p>
          <p className="text-gray-400 text-sm">Satisfação</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
