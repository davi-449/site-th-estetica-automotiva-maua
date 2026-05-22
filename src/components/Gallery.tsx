import React from 'react';

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1552933529-e359b2477262?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1599256621730-535171e28e50?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1507133351264-39817fbbdae0?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1597739239353-50270a473b9b?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=600",
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Nosso Portfólio</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">RESULTADOS REAIS</h3>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((src, index) => (
            <div 
              key={index} 
              className="relative aspect-square overflow-hidden rounded-2xl group"
            >
              <img 
                src={src} 
                alt={`Trabalho TH Estética ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6 italic">Siga-nos no Instagram para ver mais transformações diárias!</p>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors"
          >
            VER MAIS NO INSTAGRAM
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
