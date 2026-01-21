import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Ticket, Eye, EyeOff, Rocket, Users, BookOpen, MessageSquare, GripIcon, WalletCards } from 'lucide-react';
import { BlobOne, BlobTwo } from '../components/icons';
import Button from '../components/Button';
import RafflesHeatmap from '../components/RafflesHeatmap';
import { useRaffles } from '../context/RaffleContext';

export default function OverviewPage() {
    const [showBalance, setShowBalance] = useState(false);
    const navigate = useNavigate();
    const { raffles } = useRaffles();

    const stats = useMemo(() => {
        const totalCampaigns = raffles.length;
        const activeCampaigns = raffles.filter(r => {
            if (!r.drawDate) return true;
            return new Date(r.drawDate) > new Date();
        }).length;

        const totalSoldTickets = raffles.reduce((sum, r) => sum + (r.soldTickets || 0), 0);

        // Receita real: bilhetes vendidos * valor por bilhete
        const totalRevenue = raffles.reduce((sum, r) => {
            const price = parseFloat(r.quotaValue?.replace('R$', '').replace(',', '.') || '0');
            const sold = r.soldTickets || 0;
            return sum + (sold * price || 0);
        }, 0);

        return {
            totalRevenue,
            activeCampaigns,
            totalCampaigns,
            totalSoldTickets,
            pendingWithdrawal: Math.floor(totalRevenue * 0.8) // 80% do total (desconta taxa)
        };
    }, [raffles]);

    const hasNoActivity = stats.totalCampaigns === 0;

    return (
        <>
            <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 mb-6">
                {/* Balance Card */}
                <div className="bg-white max-h-fit w-full lg:w-auto lg:min-w-[360px] lg:max-w-md rounded-lg border border-blue-200 p-4 sm:p-6 relative overflow-hidden">
                    <div className="pointer-events-none select-none absolute -top-20 -left-[-250px] z-0">
                        <BlobOne className="w-[120px] sm:w-[150px] opacity-40 text-blue-400" />
                    </div>
                    <div className="pointer-events-none select-none absolute -bottom-40 -right-40 z-0">
                        <BlobTwo className="w-[250px] sm:w-[300px] opacity-30 text-blue-400" />
                    </div>
                    <div className="flex items-center justify-between relative z-10">
                        <div>
                            <p className="text-xs sm:text-sm text-blue-600 mb-1">Receita total acumulada</p>
                            <div className="flex items-center gap-2 sm:gap-3">
                                {showBalance ? (
                                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-900">
                                        R$ {stats.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                    </h2>
                                ) : (
                                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-900">
                                        R$ ••••••
                                    </h2>
                                )}
                                <Button
                                    onClick={() => setShowBalance(!showBalance)}
                                    variant="ghost"
                                    size="sm"
                                    className="p-1.5 text-blue-400 hover:text-blue-600"
                                >
                                    {showBalance ? <EyeOff size={16} className="sm:w-[18px] sm:h-[18px]" /> : <Eye size={16} className="sm:w-[18px] sm:h-[18px]" />}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {stats.pendingWithdrawal > 0 && (
                        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-blue-100">
                            <p className="text-xs text-blue-600 mb-1">Receita da campanha mais recente</p>
                            <p className="text-base sm:text-lg font-medium text-blue-900">
                                R$ {stats.pendingWithdrawal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    )}
                </div>


                <div className="min-h-full bg-white rounded-lg border border-blue-200 p-5">
                    <div className="flex items-center gap-2 mb-4">
                        <GripIcon size={22} className="text-gray-700" />
                        <p className="text-sm font-bold text-gray-700">Ações</p>
                    </div>

                    <div className="grid grid-cols-1 min-[220px]:grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="flex flex-col gap-2 items-center">
                            <button
                                onClick={() => navigate('/app/campanhas/criar')}
                                className="w-fit h-auto flex flex-col border-2 rounded-full p-4 bg-white hover:border-brand-principal transition-colors"
                            >
                                <Plus size={26} className="text-blue-600" />
                            </button>
                            <p className="text-center font-normal text-gray-400 mb-0.5 text-sm">
                                Criar campanha
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 items-center">
                            <button
                                onClick={() => navigate('/app/campanhas')}
                                className="w-fit h-auto flex flex-col border-2 rounded-full p-4 bg-white hover:border-brand-principal transition-colors"
                            >
                                <Ticket size={26} className="text-blue-600" />
                            </button>
                            <p className="text-center font-normal text-gray-400 mb-0.5 text-sm">
                                Visualizar campanhas
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 items-center">
                            <button
                                onClick={() => navigate('/app/tutoriais')}
                                className="w-fit h-auto flex flex-col border-2 rounded-full p-4 bg-white hover:border-brand-principal transition-colors"
                            >
                                <BookOpen size={26} className="text-blue-600" />
                            </button>
                            <p className="text-center font-normal text-gray-400 mb-0.5 text-sm">
                                Visualizar tutoriais
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 items-center">
                            <button
                                onClick={() => navigate('/app/suporte')}
                                className="w-fit h-auto flex flex-col border-2 rounded-full p-4 bg-white hover:border-brand-principal transition-colors"
                            >
                                <MessageSquare size={26} className="text-blue-600" />
                            </button>
                            <p className="text-center font-normal text-gray-400 mb-0.5 text-sm">
                                Falar com suporte
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {hasNoActivity ? (
                /* Empty State - Minimalista */
                <div className="space-y-6">
                    {/* Welcome Message */}
                    <div className="bg-white rounded-lg border border-blue-200 p-8 text-center">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Rocket size={28} className="text-blue-600" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold text-blue-900 mb-2">
                            Pronto para começar?
                        </h2>
                        <p className="text-blue-700 mb-6 max-w-xl mx-auto">
                            Crie sua primeira campanha e comece a vender bilhetes
                        </p>
                        <Button
                            onClick={() => navigate('/app/campanhas/criar')}
                            leftIcon={<Plus size={20} />}
                        >
                            Criar primeira campanha
                        </Button>
                    </div>

                    {/* Steps to Success */}
                    <div className="bg-white rounded-lg border border-blue-200 p-6 sm:p-8">
                        <div className="text-center mb-8">
                            <h3 className="text-xl font-semibold text-blue-900 mb-2">
                                Como funciona
                            </h3>
                            <p className="text-sm text-blue-700">
                                Siga estes passos simples para criar e gerenciar suas rifas
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="relative">
                                <div className="bg-blue-50 rounded-lg p-6 h-full border border-blue-100 hover:border-blue-300 transition-colors">
                                    <div className="flex items-center justify-center w-12 h-12 bg-brand-principal text-white rounded-lg mb-4 text-lg font-semibold">
                                        1
                                    </div>
                                    <h4 className="font-semibold text-blue-900 mb-2 text-base">Crie sua campanha</h4>
                                    <p className="text-sm text-blue-700 leading-relaxed">
                                        Configure o título, descrição do prêmio, valor dos bilhetes, quantidade disponível e data de encerramento da sua rifa
                                    </p>
                                </div>
                                {/* Connector line for desktop */}
                                <div className="hidden md:block absolute top-6 -right-3 w-6 h-0.5 bg-blue-200"></div>
                            </div>

                            <div className="relative">
                                <div className="bg-blue-50 rounded-lg p-6 h-full border border-blue-100 hover:border-blue-300 transition-colors">
                                    <div className="flex items-center justify-center w-12 h-12 bg-brand-principal text-white rounded-lg mb-4 text-lg font-semibold">
                                        2
                                    </div>
                                    <h4 className="font-semibold text-blue-900 mb-2 text-base">Divulgue e venda</h4>
                                    <p className="text-sm text-blue-700 leading-relaxed">
                                        Compartilhe o link único da sua rifa nas redes sociais, WhatsApp e com amigos. Cada venda é registrada automaticamente
                                    </p>
                                </div>
                                {/* Connector line for desktop */}
                                <div className="hidden md:block absolute top-6 -right-3 w-6 h-0.5 bg-blue-200"></div>
                            </div>

                            <div className="relative">
                                <div className="bg-blue-50 rounded-lg p-6 h-full border border-blue-100 hover:border-blue-300 transition-colors">
                                    <div className="flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-lg mb-4 text-lg font-semibold">
                                        ✓
                                    </div>
                                    <h4 className="font-semibold text-blue-900 mb-2 text-base">Realize o sorteio</h4>
                                    <p className="text-sm text-blue-700 leading-relaxed">
                                        Na data de encerramento, realize o sorteio do vencedor e receba o valor arrecadado diretamente na sua conta
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Additional info */}
                        <div className="mt-6 pt-6 border-t border-blue-100">
                            <div className="flex items-start gap-3 text-sm text-blue-700">
                                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-blue-600 text-xs">💡</span>
                                </div>
                                <p>
                                    <strong className="text-blue-900">Dica:</strong> Quanto mais você divulgar, maiores são suas chances de vender todos os bilhetes rapidamente
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* Normal State - Com atividades */
                <>
                    <div className="mb-6">
                        <h1 className="text-2xl font-semibold text-blue-900 mb-1">
                            Visão Geral
                        </h1>
                        <p className="text-blue-700">
                            Aqui está um resumo das suas campanhas
                        </p>
                    </div>

                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-2'>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                            <div className="bg-white rounded-lg border border-blue-200 p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm text-blue-700">Campanhas criadas</p>
                                    <Ticket size={18} className="text-blue-400" />
                                </div>
                                <p className="text-2xl font-semibold text-blue-900">{stats.totalCampaigns}</p>
                            </div>

                            <div className="bg-white rounded-lg border border-blue-200 p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm text-blue-700">Campanhas ativas</p>
                                    <Rocket size={18} className="text-blue-400" />
                                </div>
                                <p className="text-2xl font-semibold text-blue-900">{stats.activeCampaigns}</p>
                            </div>

                            <div className="bg-white rounded-lg border border-blue-200 p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm text-blue-700">Vendas totais de bilhetes</p>
                                    <Users size={18} className="text-blue-400" />
                                </div>
                                <p className="text-2xl font-semibold text-blue-900">{stats.totalSoldTickets}</p>
                            </div>
                        </div>

                        <div className="mb-6">
                            {(() => {
                                const activeRaffle = [...raffles].reverse().find(r => {
                                    if (!r.drawDate) return true;
                                    return new Date(r.drawDate) > new Date();
                                });
                                return activeRaffle ?
                                    <RafflesHeatmap
                                        raffle={activeRaffle} /> : null;
                            })()}
                        </div>
                    </div>


                    {/* Dicas rápidas (sem métricas inventadas) */}
                    <div className="bg-white rounded-lg border border-blue-200 p-5">
                        <h3 className="text-lg font-semibold text-blue-900 mb-3">Dicas rápidas</h3>
                        <ul className="space-y-2 text-sm text-blue-800 list-disc list-inside">
                            <li>Compartilhe o link da rifa nos grupos de WhatsApp e Stories.</li>
                            <li>Use uma capa com foto clara do prêmio e valor do bilhete.</li>
                            <li>Responda dúvidas comuns na descrição para passar confiança.</li>
                        </ul>
                    </div>
                </>
            )}
        </>
    );
}
