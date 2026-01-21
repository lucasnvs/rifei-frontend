import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import LandingHeader from '../components/LandingHeader';
import { Ticket, TrendingUp, Sparkles, Users, DollarSign, Zap, Shield, Clock, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

export default function LandingPage({ onNavigateToLogin }: LandingPageProps) {
  const navigate = useNavigate();

  const handleNavigateToLogin = () => {
    navigate('/entrar');
  };

  return (
    <div className="min-h-screen bg-white">
      <LandingHeader />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Libere todo o potencial
              <br />
              <span className="text-blue-600">das suas rifas online</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Automatize vendas, alcance milhares de pessoas e crie uma máquina de conversão no piloto automático
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleNavigateToLogin}
                size="lg"
                className="px-8 py-4 text-lg"
              >
                EXPERIMENTE GRÁTIS
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                <span>14 dias grátis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                <span>Sem cartão de crédito</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-blue-100">
              <img
                src="https://placehold.co/1200x700/3B82F6/FFFFFF?text=Painel+de+Rifas"
                alt="Painel de controle"
                className="w-full"
              />
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border border-blue-100">
              <div className="flex items-center gap-2">
                <TrendingUp className="text-green-500" size={20} />
                <span className="text-sm font-semibold">+127% vendas</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-3 border border-blue-100">
              <div className="flex items-center gap-2">
                <Users className="text-blue-500" size={20} />
                <span className="text-sm font-semibold">50k+ usuários</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colored Blocks Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Aumente suas conversões e crie uma<br />
              <span className="text-blue-600">máquina de vendas automática</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Block 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Vendas no automático
              </h3>
              <p className="text-gray-700 mb-6">
                Configure uma vez e venda 24/7. Seus bilhetes se vendem sozinhos enquanto você dorme.
              </p>
              <img
                src="https://placehold.co/400x300/3B82F6/FFFFFF?text=Vendas+Automaticas"
                alt="Vendas automáticas"
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            {/* Block 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-2 border-purple-200">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Alcance milhares de pessoas
              </h3>
              <p className="text-gray-700 mb-6">
                Compartilhe facilmente e transforme cada visitante em um comprador em potencial.
              </p>
              <img
                src="https://placehold.co/400x300/9333EA/FFFFFF?text=Alcance+Massivo"
                alt="Alcance"
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            {/* Block 3 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border-2 border-green-200">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Receba na hora
              </h3>
              <p className="text-gray-700 mb-6">
                Pagamentos instantâneos direto na sua conta. Sem burocracias ou complicações.
              </p>
              <img
                src="https://placehold.co/400x300/22C55E/FFFFFF?text=Pagamentos+Instantaneos"
                alt="Pagamentos"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Abra vendas e feche negócios
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Use nossa plataforma para divulgar seus prêmios de formas inovadoras: sorteios relâmpago, 
                rifas temáticas e muito mais para aumentar sua receita.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-700">Interface intuitiva e fácil de usar</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-700">Pagamentos seguros e automáticos</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-700">Suporte dedicado 24/7</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://placehold.co/600x400/3B82F6/FFFFFF?text=Dashboard"
                alt="Dashboard"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Recursos poderosos para<br />
              <span className="text-blue-600">vender mais rifas</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ticket className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Gestão de bilhetes</h3>
              <p className="text-gray-600 text-sm">
                Controle total sobre numeração e distribuição de bilhetes
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-purple-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">100% Seguro</h3>
              <p className="text-gray-600 text-sm">
                Pagamentos criptografados e proteção de dados
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-green-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Sorteio automático</h3>
              <p className="text-gray-600 text-sm">
                Sistema automatizado de sorteio com transparência total
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-orange-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Personalização</h3>
              <p className="text-gray-600 text-sm">
                Customize cores, logos e mensagens da sua rifa
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">A escolha de milhares de organizadores</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-5xl font-bold mb-2">10k+</div>
              <div className="text-blue-100">Rifas criadas</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">R$ 5M+</div>
              <div className="text-blue-100">Distribuídos em prêmios</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Satisfação dos usuários</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            O que dizem nossos clientes
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border-2 border-gray-100 shadow-lg">
              <div className="text-yellow-500 mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6">
                "A plataforma mudou completamente como faço rifas. Vendi 500 bilhetes em 2 dias!"
              </p>
              <div className="font-semibold text-gray-900">Maria Silva</div>
              <div className="text-sm text-gray-500">Influenciadora Digital</div>
            </div>

            <div className="bg-white p-8 rounded-2xl border-2 border-gray-100 shadow-lg">
              <div className="text-yellow-500 mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6">
                "Fácil de usar e resultados incríveis. Consegui arrecadar R$ 50mil para minha ONG."
              </p>
              <div className="font-semibold text-gray-900">João Santos</div>
              <div className="text-sm text-gray-500">Gestor de ONG</div>
            </div>

            <div className="bg-white p-8 rounded-2xl border-2 border-gray-100 shadow-lg">
              <div className="text-yellow-500 mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6">
                "Sistema profissional e confiável. Meus clientes amam a experiência de compra."
              </p>
              <div className="font-semibold text-gray-900">Ana Costa</div>
              <div className="text-sm text-gray-500">Empreendedora</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Turbine suas vendas em 3 passos simples
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Comece a vender rifas em minutos
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Crie sua conta</h3>
              <p className="text-gray-600">
                Cadastre-se grátis e aproveite 14 dias de teste sem compromisso
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Configure sua rifa</h3>
              <p className="text-gray-600">
                Defina prêmio, quantidade de bilhetes, valor e data do sorteio
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl font-bold">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Compartilhe e venda</h3>
              <p className="text-gray-600">
                Divulgue o link nas redes sociais e veja as vendas acontecerem
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Comece a vender mais rifas hoje mesmo
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Transforme mais visitantes em compradores com nossa plataforma completa
          </p>
          <Button
            onClick={handleNavigateToLogin}
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100 px-12 py-4 text-lg font-semibold"
          >
            COMEÇAR A USAR GRÁTIS
          </Button>
          <p className="mt-4 text-blue-200 text-sm">
            Sem cartão de crédito • Cancele quando quiser
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">© 2026 Rifei. Todos os direitos reservados.</p>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white">Termos de Uso</a>
            <a href="#" className="hover:text-white">Política de Privacidade</a>
            <a href="#" className="hover:text-white">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
