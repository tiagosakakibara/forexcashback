import { useState } from 'react';
import { Mail, Phone, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';

export const CTASection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="cadastro" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-neon-green/10 via-transparent to-transparent"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 md:p-12 border-2 border-neon-green/30 glow-green">
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Pronto para <span className="text-gradient">Maximizar</span> seus Lucros?
              </h2>
              <p className="text-xl text-gray-400">
                Cadastre-se agora e comece a receber cashback em todas as suas operações
              </p>
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full glass border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-green transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                      Telefone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full glass border border-white/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-green transition-colors"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full glass border border-white/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-green transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" className="w-full text-lg py-4">
                    Começar Agora - É Grátis
                  </Button>
                </div>

                <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-neon-green" size={16} />
                    <span>100% Grátis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-neon-green" size={16} />
                    <span>Sem Taxas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-neon-green" size={16} />
                    <span>Cashback Vitalício</span>
                  </div>
                </div>
              </form>
            ) : (
              <div className="text-center py-12">
                <CheckCircle2 className="text-neon-green mx-auto mb-4 glow-green" size={64} />
                <h3 className="text-2xl font-bold text-white mb-2">Cadastro Recebido!</h3>
                <p className="text-gray-400">
                  Em breve entraremos em contato com você para ativar seu cashback.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Ao se cadastrar, você concorda com nossos Termos de Uso e Política de Privacidade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
