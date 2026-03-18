import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../components/Button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center glow-green">
              <span className="text-dark-950 font-bold text-xl">FC</span>
            </div>
            <span className="text-xl font-bold text-white">
              Forex <span className="text-gradient">Cashback</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="text-gray-300 hover:text-neon-green transition-colors"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('corretoras')}
              className="text-gray-300 hover:text-neon-green transition-colors"
            >
              Corretoras
            </button>
            <Button
              variant="primary"
              onClick={() => scrollToSection('cadastro')}
            >
              Começar Agora
            </Button>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4 glass-strong rounded-lg p-4">
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="text-gray-300 hover:text-neon-green transition-colors text-left"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('corretoras')}
              className="text-gray-300 hover:text-neon-green transition-colors text-left"
            >
              Corretoras
            </button>
            <Button
              variant="primary"
              onClick={() => scrollToSection('cadastro')}
              className="w-full"
            >
              Começar Agora
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};
