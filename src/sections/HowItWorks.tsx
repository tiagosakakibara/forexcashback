import { UserPlus, Link2, DollarSign } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';

export const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Cadastre-se Grátis',
      description: 'Crie sua conta em menos de 2 minutos. Sem taxas, sem burocracia.',
      step: '01'
    },
    {
      icon: Link2,
      title: 'Conecte sua Corretora',
      description: 'Escolha sua corretora favorita e conecte através do nosso link exclusivo.',
      step: '02'
    },
    {
      icon: DollarSign,
      title: 'Receba Cashback',
      description: 'Opere normalmente e receba cashback automático em cada trade realizado.',
      step: '03'
    }
  ];

  return (
    <section id="como-funciona" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          subtitle="Comece a lucrar em 3 passos simples"
        >
          Como Funciona
        </SectionTitle>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="glass-strong rounded-2xl p-8 relative group hover:scale-105 transition-all duration-300 hover:border-neon-green/50"
              >
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center border-2 border-neon-green/30 text-neon-green font-bold text-2xl">
                  {step.step}
                </div>

                <div className="w-16 h-16 bg-neon-green/20 rounded-xl flex items-center justify-center mb-6 group-hover:glow-green transition-all">
                  <Icon className="text-neon-green" size={32} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white">
                  {step.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>

                <div className="mt-6 h-1 bg-gradient-to-r from-neon-green to-transparent rounded-full"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 glass rounded-2xl p-8 text-center max-w-3xl mx-auto border border-neon-green/20">
          <p className="text-xl text-gray-300">
            <span className="text-neon-green font-bold">Não pagamos apenas uma vez.</span>{' '}
            Você recebe cashback em <span className="underline decoration-neon-green">todas</span> as suas operações,
            todos os dias, automaticamente.
          </p>
        </div>
      </div>
    </section>
  );
};
