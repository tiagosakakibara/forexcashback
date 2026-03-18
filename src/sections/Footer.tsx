import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-neon-green rounded-lg flex items-center justify-center glow-green">
                <span className="text-dark-950 font-bold text-xl">FC</span>
              </div>
              <span className="text-xl font-bold text-white">
                Forex <span className="text-gradient">Cashback</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A melhor plataforma para receber cashback em suas operações Forex. Maximize seus lucros com as melhores corretoras do mercado.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#como-funciona" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#corretoras" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Corretoras
                </a>
              </li>
              <li>
                <a href="#cadastro" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Cadastro
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Aviso de Risco
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
                  Compliance
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail size={16} className="text-neon-green" />
                <a href="mailto:contato@forexcashback.com" className="hover:text-neon-green transition-colors">
                  contato@forexcashback.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone size={16} className="text-neon-green" />
                <a href="tel:+5511999999999" className="hover:text-neon-green transition-colors">
                  +55 11 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="text-neon-green mt-0.5 flex-shrink-0" />
                <span>São Paulo, SP - Brasil</span>
              </li>
            </ul>

            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-neon-green/20 hover:text-neon-green transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-neon-green/20 hover:text-neon-green transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-neon-green/20 hover:text-neon-green transition-all">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-neon-green/20 hover:text-neon-green transition-all">
                <Youtube size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Forex Cashback Corretoras. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs text-center md:text-right max-w-2xl">
              <strong className="text-yellow-500">Aviso de Risco:</strong> Trading de Forex e CFDs envolve riscos significativos.
              Certifique-se de entender os riscos antes de operar.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
