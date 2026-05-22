import React, { useState } from 'react';
import { Menu, X, Car } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPath, navigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Início', path: '/' },
    { label: 'Serviços', path: '/servicos' },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Contato', path: '/contato' },
  ];

  const handleNav = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => handleNav('/')}
        >
          <div className="bg-primary p-2 rounded-lg group-hover:bg-primary/80 transition-colors">
            <Car className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-white">
            TH <span className="text-primary">ESTÉTICA</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                currentPath === item.path ? "text-primary" : "text-gray-400"
              )}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://wa.me/5511993287447"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-full text-sm font-bold transition-transform active:scale-95"
          >
            AGENDAR AGORA
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "fixed inset-0 top-[73px] bg-black z-40 md:hidden transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={cn(
                "text-2xl font-bold transition-colors",
                currentPath === item.path ? "text-primary" : "text-white"
              )}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://wa.me/5511993287447"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold"
          >
            WHATSAPP
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
