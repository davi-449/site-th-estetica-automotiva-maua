import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactInfo = () => {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-secondary p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-2xl mb-6">
              <Phone className="text-primary w-6 h-6" />
            </div>
            <h4 className="text-white font-bold mb-2">Telefone</h4>
            <p className="text-gray-400 text-sm">(11) 99328-7447</p>
          </div>

          <div className="bg-secondary p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-2xl mb-6">
              <Mail className="text-primary w-6 h-6" />
            </div>
            <h4 className="text-white font-bold mb-2">E-mail</h4>
            <p className="text-gray-400 text-sm">contato@th-estetica.com.br</p>
          </div>

          <div className="bg-secondary p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-2xl mb-6">
              <MapPin className="text-primary w-6 h-6" />
            </div>
            <h4 className="text-white font-bold mb-2">Endereço</h4>
            <p className="text-gray-400 text-sm">R. São João, 773, Mauá - SP</p>
          </div>

          <div className="bg-secondary p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-4 rounded-2xl mb-6">
              <Clock className="text-primary w-6 h-6" />
            </div>
            <h4 className="text-white font-bold mb-2">Horário</h4>
            <p className="text-gray-400 text-sm">Seg - Sáb: 08:00 - 18:00</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
