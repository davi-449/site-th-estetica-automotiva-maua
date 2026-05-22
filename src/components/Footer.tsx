import React from 'react';
import { Car, Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-secondary pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Car className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tighter text-white">
                TH <span className="text-primary">ESTÉTICA</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Referência em estética automotiva premium em Mauá. Cuidado detalhado para quem valoriza seu patrimônio.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-primary transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><button onClick={() => navigate('/')} className="hover:text-primary transition-colors">Início</button></li>
              <li><button onClick={() => navigate('/servicos')} className="hover:text-primary transition-colors">Serviços</button></li>
              <li><button onClick={() => navigate('/sobre')} className="hover:text-primary transition-colors">Sobre Nós</button></li>
              <li><button onClick={() => navigate('/contato')} className="hover:text-primary transition-colors">Contato</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Nossos Serviços</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Polimento Técnico</li>
              <li>Vitrificação de Pintura</li>
              <li>Higienização Interna</li>
              <li>Limpeza de Motor</li>
              <li>Estética de Faróis</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0" size={18} />
                <span>R. São João, 773 - Jardim Estrela, Mauá - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={18} />
                <span>(11) 99328-7447</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={18} />
                <span>contato@th-estetica.com.br</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-xs text-gray-500">
          <p>© 2026 TH Estética Automotiva. Todos os direitos reservados. Desenvolvido por DavidCode.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
