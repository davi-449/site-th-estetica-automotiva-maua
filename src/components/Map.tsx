import React from 'react';

const Map = () => {
  return (
    <section className="h-[450px] w-full relative">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3654.5936!2d-46.428158!3d-23.674524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce69622d057777%3A0xc665191062b53468!2sR.%20S%C3%A3o%20Jo%C3%A3o%2C%20773%20-%20Jardim%20Estrela%2C%20Mau%C3%A1%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1716380000000!5m2!1spt-BR!2sbr"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="TH Estética Automotiva Localização"
        className="grayscale invert"
      ></iframe>
      
      <div className="absolute top-8 left-8 bg-black/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl max-w-xs hidden md:block">
        <h4 className="text-white font-bold mb-2">Visite nossa oficina</h4>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          R. São João, 773 - Jardim Estrela, <br />
          Mauá - SP, 09330-010
        </p>
        <a 
          href="https://goo.gl/maps/TH-ESTETICA-MAP-LINK" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary text-sm font-bold border-b border-primary"
        >
          VER NO GOOGLE MAPS
        </a>
      </div>
    </section>
  );
};

export default Map;
