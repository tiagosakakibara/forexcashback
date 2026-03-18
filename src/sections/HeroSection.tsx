import { TrendingUp, Users, Award } from 'lucide-react';
import { Button } from '../components/Button';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-radial from-neon-green/10 via-dark-950 to-dark-950"></div>

      <div className="absolute top-20 left-10 w-72 h-72 bg-neon-green/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block glass px-4 py-2 rounded-full text-sm text-neon-green border border-neon-green/30">
              <span className="animate-pulse">🔥</span> Cashback em todas as operações
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Lucre Mais com{' '}
              <span className="text-gradient">Cashback Forex</span>
            </h1>

            <p className="text-xl text-gray-400 leading-relaxed">
              Receba até <span className="text-neon-green font-bold">80% de cashback</span> em
              todas as suas operações nas melhores corretoras do mercado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                onClick={() => document.getElementById('cadastro')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-lg"
              >
                Começar Agora
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-lg"
              >
                Saiba Mais
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Users className="text-neon-green" size={24} />
                <div>
                  <p className="text-2xl font-bold text-white">10k+</p>
                  <p className="text-sm text-gray-400">Traders Ativos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="text-neon-green" size={24} />
                <div>
                  <p className="text-2xl font-bold text-white">R$ 2M+</p>
                  <p className="text-sm text-gray-400">Em Cashback Pago</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="text-neon-green" size={24} />
                <div>
                  <p className="text-2xl font-bold text-white">4.9/5</p>
                  <p className="text-sm text-gray-400">Avaliação</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-strong rounded-2xl p-6 animate-float">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Desempenho Cashback</h3>
                <span className="text-neon-green text-sm">+24.5%</span>
              </div>

              <div className="h-64 relative">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00ff88" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 0 150 Q 50 120, 100 130 T 200 100 T 300 80 T 400 50"
                    stroke="#00ff88"
                    strokeWidth="3"
                    fill="none"
                    className="drop-shadow-lg"
                  />

                  <path
                    d="M 0 150 Q 50 120, 100 130 T 200 100 T 300 80 T 400 50 L 400 200 L 0 200 Z"
                    fill="url(#gradient)"
                  />

                  <circle cx="400" cy="50" r="6" fill="#00ff88" className="animate-pulse">
                    <animate attributeName="r" from="4" to="8" dur="1s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
                <div>
                  <p className="text-xs text-gray-400">Hoje</p>
                  <p className="text-lg font-bold text-neon-green">$127</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Esta Semana</p>
                  <p className="text-lg font-bold text-white">$892</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Este Mês</p>
                  <p className="text-lg font-bold text-white">$3.2k</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 glass rounded-xl p-4 border border-neon-green/30 glow-green">
              <p className="text-xs text-gray-400">Próximo Pagamento</p>
              <p className="text-2xl font-bold text-neon-green">R$ 450</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
