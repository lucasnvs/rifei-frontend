import { useNavigate } from 'react-router-dom';
import LandingHeader from '../components/LandingHeader';
import Button from '../components/Button';
import { useState } from 'react';
import AuthSidebar from './AuthSidebar';
import { CreditCard } from 'lucide-react';

function DiagramBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.05]"
      viewBox="0 0 1200 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M100 120 H400 V260 H700" stroke="#0f172a" />
      <path d="M400 260 V360 H900" stroke="#0f172a" />
      <path d="M700 120 H1000 V260" stroke="#0f172a" />

      <circle cx="100" cy="120" r="4" fill="#0f172a" />
      <circle cx="400" cy="120" r="4" fill="#0f172a" />
      <circle cx="400" cy="260" r="4" fill="#0f172a" />
      <circle cx="700" cy="260" r="4" fill="#0f172a" />
      <circle cx="700" cy="120" r="4" fill="#0f172a" />
      <circle cx="1000" cy="260" r="4" fill="#0f172a" />
      <circle cx="900" cy="360" r="4" fill="#0f172a" />
    </svg>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <AuthSidebar open={authOpen} onClose={() => setAuthOpen(false)} />

      <LandingHeader handleNavigateLoginRegister={() => setAuthOpen(true)} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div
          className="absolute inset-0 
          bg-[radial-gradient(rgba(15,23,42,0.06)_1px,transparent_1px)] 
          bg-[size:18px_18px]"
        />

        <DiagramBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 border-r border-l">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Venda RIFAS online <br />
            <span className="text-blue-600">com controle e transparência</span>
          </h1>

          <p className="text-2xl text-gray-600 max-w-2xl mb-10">
            Plataforma para gestão de rifas digitais, com pagamentos
            automatizados, controle de participantes e sorteio transparente.
          </p>

          <Button
            size="lg"
            className="px-10 py-4 text-lg"
            onClick={() => navigate('/entrar')}
          >
            Começar grátis
          </Button>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-500">
            <span>Sem cartão</span>
            <span>•</span>
            <span>14 dias grátis</span>
          </div>
        </div>
      </section>

      {/* VALUE */}
      <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 border-t border-r border-l">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ferramentas para organizar rifas digitais
              <br />
              de forma simples e responsável.
            </h2>

            <ul className="space-y-4 text-lg text-gray-700">
              <li>• Gestão completa de participantes e bilhetes</li>
              <li>• Pagamentos integrados e automatizados</li>
              <li>• Sorteio transparente com registro</li>
              <li>• Painel simples e fácil de usar</li>
            </ul>
          </div>

          <div className="rounded-xl border shadow-sm overflow-hidden">
            <img
              src="https://placehold.co/720x420/FFFFFF/000000?text=Painel+da+Rifa"
              alt="Painel da rifa"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 border-t border-r border-l">
        <div className="grid md:grid-cols-2 gap-12">

          <div className="border px-10 py-8">
            <div className='mb-4 bg-gray-400 p-4 inline-block'>
              <CreditCard size={26} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Criação simplificada
            </h3>
            <p className="text-gray-600 text-md leading-relaxed">
              Crie e gerencie suas rifas digitais com facilidade, usando
              ferramentas intuitivas que simplificam todo o processo.
            </p>
          </div>

          <div className="border px-10 py-8">
            <div className='mb-4 bg-gray-400 p-4 inline-block'>
              <CreditCard size={26} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Pagamentos automatizados
            </h3>
            <p className="text-gray-600 text-md leading-relaxed">
              Integre métodos de pagamento seguros e automatize a
              arrecadação, garantindo uma experiência tranquila para você e
              seus participantes.
            </p>
          </div>

          <div className="border px-10 py-8">
            <div className='mb-4 bg-gray-400 p-4 inline-block'>
              <CreditCard size={26} />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Sorteios transparentes
            </h3>
            <p className="text-gray-600 text-md leading-relaxed">
              Realize sorteios de forma justa e transparente, com registros
              claros que aumentam a confiança dos participantes.
            </p>
          </div>
        </div>
      </section>

      {/* COMPLIANCE BR */}
      <section className="py-20 px-4 bg-gray-50 border-t border-b">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Uso responsável e conformidade legal
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">
            A plataforma atua como ferramenta tecnológica para criação,
            gerenciamento e divulgação de rifas digitais. A realização,
            divulgação e comercialização de rifas é de inteira responsabilidade
            do organizador, que deve garantir conformidade com a legislação
            vigente, incluindo autorizações necessárias, regras claras,
            transparência no sorteio e destinação dos valores arrecadados.
          </p>

          <p className="text-gray-600 text-sm leading-relaxed mt-4">
            Não nos responsabilizamos por campanhas realizadas em desacordo com
            a legislação brasileira, incluindo, mas não se limitando, normas
            estaduais, municipais ou federais aplicáveis a sorteios, promoções
            comerciais ou ações similares.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-xs text-gray-500 border-t">
        © 2026 Rifei. Plataforma tecnológica para gestão de rifas digitais.
      </footer>
    </div>
  );
}
