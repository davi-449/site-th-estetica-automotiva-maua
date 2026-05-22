import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ricardo Oliveira',
    text: 'Trabalho impecável! Meu carro parecia novo de novo. O polimento técnico removeu todos os riscos que me incomodavam.',
    car: 'BMW 320i',
  },
  {
    name: 'Juliana Santos',
    text: 'A higienização interna é de outro planeta. O cheiro de limpeza dura semanas. Recomendo muito a TH Estética.',
    car: 'Jeep Compass',
  },
  {
    name: 'Marcos Pereira',
    text: 'Vitrifiquei meu carro assim que saiu da concessionária. O brilho é absurdo e a facilidade de lavar depois é incrível.',
    car: 'Audi A3',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-secondary overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm text-left">Depoimentos</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white text-left">O QUE DIZEM <br />NOSSOS CLIENTES</h3>
          </div>
          <div className="bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/5 flex items-center gap-6">
            <div className="text-right">
              <p className="text-2xl font-black text-white">4.9/5</p>
              <p className="text-gray-500 text-xs font-bold uppercase">Google Reviews</p>
            </div>
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-black p-8 rounded-3xl border border-white/5 relative">
              <Quote className="text-primary/20 absolute top-8 right-8" size={48} />
              <div className="flex text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-300 leading-relaxed mb-8 relative z-10">
                "{t.text}"
              </p>
              <div>
                <p className="text-white font-bold">{t.name}</p>
                <p className="text-primary text-xs font-bold uppercase tracking-widest">{t.car}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
