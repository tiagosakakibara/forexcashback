import { Star, Shield, ArrowRight } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { Broker } from '../types';

export const BrokersRanking = () => {
  const brokers: Broker[] = [
    {
      id: '1',
      name: 'IC Markets',
      cashback_rate: 80,
      min_deposit: 200,
      rating: 4.9,
      regulation: ['ASIC', 'CySEC'],
      features: ['Spreads ultra baixos', 'Execução rápida', 'MT4/MT5'],
      link: '#'
    },
    {
      id: '2',
      name: 'Exness',
      cashback_rate: 75,
      min_deposit: 10,
      rating: 4.8,
      regulation: ['FCA', 'CySEC'],
      features: ['Depósito mínimo baixo', 'Saque instantâneo', 'Copy Trading'],
      link: '#'
    },
    {
      id: '3',
      name: 'XM',
      cashback_rate: 70,
      min_deposit: 5,
      rating: 4.7,
      regulation: ['ASIC', 'CySEC', 'IFSC'],
      features: ['Bônus de boas-vindas', 'Educação gratuita', '1000+ ativos'],
      link: '#'
    },
    {
      id: '4',
      name: 'FBS',
      cashback_rate: 65,
      min_deposit: 1,
      rating: 4.6,
      regulation: ['CySEC', 'IFSC'],
      features: ['Menor depósito', 'Leverage até 1:3000', 'Programa VIP'],
      link: '#'
    }
  ];

  return (
    <section id="corretoras" className="py-20 bg-gradient-to-b from-dark-950 to-dark-900">
      <div className="container mx-auto px-4">
        <SectionTitle
          subtitle="Escolha entre as corretoras mais confiáveis do mercado"
        >
          Melhores Corretoras
        </SectionTitle>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full glass-strong rounded-2xl overflow-hidden">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Rank</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Corretora</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Cashback</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Depósito Mín.</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Avaliação</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Regulação</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Destaques</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Ação</th>
              </tr>
            </thead>
            <tbody>
              {brokers.map((broker, index) => (
                <tr
                  key={broker.id}
                  className="border-t border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-6">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-neon-green text-dark-950 glow-green' : 'bg-dark-800 text-gray-400'
                    }`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center font-bold text-dark-950">
                        {broker.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-white text-lg">{broker.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className="text-neon-green font-bold text-xl">{broker.cashback_rate}%</span>
                  </td>
                  <td className="px-6 py-6">
                    <span className="text-white">${broker.min_deposit}</span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <Star className="text-yellow-400 fill-yellow-400" size={16} />
                      <span className="text-white font-semibold">{broker.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <Shield className="text-primary-400" size={16} />
                      <span className="text-gray-400 text-sm">{broker.regulation.join(', ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-wrap gap-2">
                      {broker.features.slice(0, 2).map((feature, i) => (
                        <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <Button variant="outline" className="text-sm px-4 py-2">
                      Abrir Conta
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden space-y-6">
          {brokers.map((broker, index) => (
            <div
              key={broker.id}
              className="glass-strong rounded-2xl p-6 hover:border-neon-green/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                    index === 0 ? 'bg-neon-green text-dark-950 glow-green' : 'bg-dark-800 text-gray-400'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-white">{broker.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="text-yellow-400 fill-yellow-400" size={14} />
                      <span className="text-sm text-gray-400">{broker.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">Cashback</p>
                  <p className="text-2xl font-bold text-neon-green">{broker.cashback_rate}%</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Depósito Mín.</p>
                  <p className="text-white font-semibold">${broker.min_deposit}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Regulação</p>
                  <div className="flex items-center gap-1">
                    <Shield className="text-primary-400" size={14} />
                    <p className="text-white text-sm">{broker.regulation[0]}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {broker.features.map((feature, i) => (
                  <span key={i} className="text-xs bg-white/10 px-3 py-1 rounded-full text-gray-300">
                    {feature}
                  </span>
                ))}
              </div>

              <Button variant="outline" className="w-full">
                Abrir Conta <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400">
            Todas as corretoras são regulamentadas e verificadas pela nossa equipe
          </p>
        </div>
      </div>
    </section>
  );
};
