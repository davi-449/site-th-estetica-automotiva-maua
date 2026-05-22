import React from 'react';
import ContactInfo from '../components/ContactInfo';
import Map from '../components/Map';
import { Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24">
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">Fale Conosco</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Dúvidas, orçamentos ou agendamentos? Estamos prontos para te atender.
          </p>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-white mb-8 uppercase tracking-tighter">Mande uma mensagem</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Nome</label>
                    <input type="text" placeholder="Seu nome completo" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">WhatsApp</label>
                    <input type="text" placeholder="(11) 99999-9999" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Modelo do Carro</label>
                  <input type="text" placeholder="Ex: BMW 320i 2023" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Mensagem</label>
                  <textarea rows={4} placeholder="Como podemos te ajudar?" className="w-full bg-secondary border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"></textarea>
                </div>
                <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all w-full md:w-fit">
                  ENVIAR MENSAGEM <Send size={18} />
                </button>
              </form>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-3xl font-bold text-white mb-8 uppercase tracking-tighter">Onde Estamos</h2>
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      <Map />
    </div>
  );
};

export default Contact;
