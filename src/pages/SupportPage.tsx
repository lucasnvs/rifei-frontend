import React, { useState } from 'react';
import { MessageSquare, Youtube, HelpCircle, ChevronDown, Phone } from 'lucide-react';
import Button from '../components/Button';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const SupportPage: React.FC = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: 'Como criar uma campanha?',
      answer: 'Para criar uma campanha, vá até o painel principal e clique no botão "Criar Nova Campanha". Preencha as informações necessárias como título, descrição, valor dos bilhetes, quantidade de bilhetes disponíveis e data de encerramento. Após preencher todos os campos, clique em "Criar Campanha".'
    },
    {
      id: 2,
      question: 'Como adicionar bilhete premiado?',
      answer: 'Após criar sua campanha, acesse os detalhes da campanha e vá até a seção "Gerenciar Bilhetes". Lá você encontrará a opção "Adicionar Bilhete Premiado" onde poderá selecionar o número do bilhete vencedor e definir o prêmio correspondente.'
    },
    {
      id: 3,
      question: 'Como funciona o sistema de afiliação?',
      answer: 'O sistema de afiliação permite que você convide outras pessoas para divulgar suas campanhas. Cada afiliado recebe um link único e ganha comissão sobre as vendas realizadas através deste link. Você pode gerenciar seus afiliados na aba "Afiliações".'
    },
    {
      id: 4,
      question: 'Como recebo os pagamentos?',
      answer: 'Os pagamentos são processados através da plataforma e podem ser retirados na sua carteira digital. Acesse a seção "Configurações" > "Financeiro" para configurar suas preferências de pagamento e realizar saques.'
    },
    {
      id: 5,
      question: 'Posso editar uma campanha após criá-la?',
      answer: 'Sim, você pode editar algumas informações da campanha como descrição e imagens. No entanto, após a primeira venda, campos como valor do bilhete e quantidade total não podem ser alterados para manter a integridade da campanha.'
    }
  ];

  const toggleFAQ = (id: number) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5551999291072', '_blank');
  };

  const handleYouTubeClick = () => {
    window.open('https://youtube.com/', '_blank');
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-2">
            Suporte
          </h1>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* WhatsApp Support Card */}
          <div className="flex flex-col bg-white rounded-xl shadow-lg border border-blue-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Precisa de ajuda?
            </h2>
            <p className="text-gray-600 mb-4">
              Nos envie uma mensagem através do nosso WhatsApp.
            </p>
            <div className="mb-4">
              <p className="text-gray-700 font-medium">
                • WhatsApp +55 (51) 9 9929-1072
              </p>
            </div>
            <Button
              onClick={handleWhatsAppClick}
              variant="primary"
              size="lg"
              leftIcon={<Phone size={20} />}
              className="bg-green-500 hover:bg-green-600 focus:ring-green-500 mt-auto"
            >
              Entrar em contato
            </Button>
          </div>

          {/* Tutorials Card */}
          {/* <div className="flex flex-col bg-white rounded-xl shadow-lg border border-blue-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Tutoriais
            </h2>
            <p className="text-gray-600 mb-4">
              Assista tutoriais de como utilizar a plataforma através do nosso canal no YouTube.
            </p>
            <Button
              onClick={handleYouTubeClick}
              variant="primary"
              size="lg"
              leftIcon={<Youtube size={20} />}
              className="bg-gray-900 hover:bg-gray-800 focus:ring-gray-700 mt-auto"
            >
              Assistir tutoriais
            </Button>
          </div> */}
        </div>

        {/* FAQ Section - Full Width */}
        <div className="bg-white rounded-xl shadow-lg border border-blue-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-600 mb-6">
            Veja a resposta para a sua dúvida abaixo
          </p>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors"
              >
                <Button
                  onClick={() => toggleFAQ(faq.id)}
                  variant="ghost"
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-gray-500 transition-transform duration-200 ${
                      expandedFAQ === faq.id ? 'transform rotate-180' : ''
                    }`}
                  />
                </Button>
                {expandedFAQ === faq.id && (
                  <div className="px-4 pb-4 pt-2 text-gray-600 border-t border-gray-100 bg-gray-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
