import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Ticket, TrendingUp, Users, BookOpen, MessageSquare, Lightbulb, Settings, Plus, Zap, Eye, EyeOff, Rocket } from 'lucide-react';
import CreateCampaignForm from './CreateCampaignPage';
import SuggestionPage from './SuggestionPage';
import SupportPage from './SupportPage';
import CampaignsPage from './CampaignsPage';
import DashboardHeader from '../components/DashboardHeader';
import Sidebar, { SidebarGroup } from '../components/Sidebar';
import { BlobOne, BlobTwo, WineraLogo } from '../components/icons';
import Button from '../components/Button';
import { WelcomeModal } from '../components/WelcomeModal';

interface DashboardProps {
    user: { name: string; email: string };
    onLogout: () => void;
}

type DashboardPage = 'overview' | 'campanhas' | 'ranking' | 'reservas' | 'relatorios' | 'afiliacoes' | 'configuracoes' | 'tutoriais' | 'suporte' | 'sugestoes';

const BETA_MODAL_STORAGE_KEY = 'rifei_beta_modal_seen';
const BETA_MODAL_EXPIRY_DAYS = 7;
const shouldShowBetaModal = (): boolean => {
    try {
        const stored = localStorage.getItem(BETA_MODAL_STORAGE_KEY);
        if (!stored) return true;

        const { timestamp } = JSON.parse(stored);
        const now = new Date().getTime();
        const expiryTime = timestamp + (BETA_MODAL_EXPIRY_DAYS * 24 * 60 * 60 * 1000);

        return now > expiryTime;
    } catch {
        return true;
    }
};

const markBetaModalAsSeen = () => {
    try {
        const data = {
            timestamp: new Date().getTime(),
            seen: true
        };
        localStorage.setItem(BETA_MODAL_STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('Erro ao salvar estado do modal:', error);
    }
};

export default function Dashboard({ user, onLogout }: DashboardProps) {
    const [currentPage, setCurrentPage] = useState<DashboardPage>('overview');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);
    const [showBalance, setShowBalance] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setShowWelcomeModal(shouldShowBetaModal());
    }, []);

    // Mock data - replace with real data
    const stats = {
        totalRevenue: 1, // Altere para valor > 0 para testar com dados
        activeCampaigns: 1,
        totalCampaigns: 1,
        totalParticipants: 23,
        pendingWithdrawal: 0
    };

    const hasNoActivity = stats.totalCampaigns === 0;

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const handlePageChange = (page: DashboardPage) => {
        setCurrentPage(page);
        closeMobileMenu();
    };

    const handleCloseBetaModal = () => {
        markBetaModalAsSeen();
        setShowWelcomeModal(false);
    };

    const sidebarGroups: SidebarGroup[] = [
        {
            title: 'Painel',
            items: [
                {
                    id: 'overview',
                    label: 'Visão Geral',
                    icon: <Clock size={20} />,
                    path: '/app',
                },
                {
                    id: 'campanhas',
                    label: 'Campanhas',
                    icon: <Ticket size={20} />,
                    path: '/app/campanhas',
                },
            ],
        },
        {
            title: 'Suporte & Ajuda',
            items: [
                {
                    id: 'tutoriais',
                    label: 'Tutoriais',
                    icon: <BookOpen size={20} />,
                    path: '/app/tutoriais',
                },
                {
                    id: 'suporte',
                    label: 'Suporte',
                    icon: <MessageSquare size={20} />,
                    path: '/app/suporte',
                },
                {
                    id: 'configuracoes',
                    label: 'Configurações',
                    icon: <Settings size={20} />,
                    path: '/app/configuracoes',
                },
            ],
        },
        {
            title: 'Build In Public',
            items: [
                {
                    id: 'sugestoes',
                    label: 'Sugestões',
                    icon: <Lightbulb size={20} />,
                    path: '/app/sugestoes',
                },
            ]
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <DashboardHeader
                user={user}
                onMenuClick={() => setIsMobileMenuOpen(true)}
                onLogout={handleLogout}
            />

            {/* Container com Sidebar + Main Content */}
            <div className="flex flex-1 overflow-hidden">
                <Sidebar
                    groups={sidebarGroups}
                    isMobileMenuOpen={isMobileMenuOpen}
                    onCloseMobileMenu={closeMobileMenu}
                />

                {/* Main Content */}
                <main className="flex-1 px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8 overflow-y-auto bg-blue-50 relative">
                    {currentPage === 'overview' && (
                        <>
                            <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 mb-6">
                                {/* Balance Card */}
                                <div className="bg-white w-full lg:w-auto lg:min-w-[320px] lg:max-w-md rounded-lg border border-blue-200 p-4 sm:p-6 relative overflow-hidden">
                                    <div className="pointer-events-none select-none absolute -top-20 -left-[-250px] z-0">
                                        <BlobOne className="w-[120px] sm:w-[150px] opacity-40 text-blue-400" />
                                    </div>
                                    <div className="pointer-events-none select-none absolute -bottom-40 -right-40 z-0">
                                        <BlobTwo className="w-[250px] sm:w-[300px] opacity-30 text-blue-400" />
                                    </div>
                                    <div className="flex items-center justify-between relative z-10">
                                        <div>
                                            <p className="text-xs sm:text-sm text-blue-600 mb-1">Saldo disponível</p>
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
                                            <p className="text-xs text-blue-600 mb-1">Disponível para saque</p>
                                            <p className="text-base sm:text-lg font-medium text-blue-900">
                                                R$ {stats.pendingWithdrawal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Quick Actions Grid */}
                                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                                    <Button
                                        onClick={() => setCurrentPage('campanhas')}
                                        variant="outline"
                                        className="h-auto flex flex-col items-start p-3 sm:p-4 text-left bg-white hover:bg-blue-50 transition-colors"
                                    >
                                        <Plus size={18} className="text-blue-600 mb-1.5 sm:mb-2" />
                                        <h3 className="font-medium text-blue-900 mb-0.5 text-xs sm:text-sm">Criar campanha</h3>
                                        <p className="text-[10px] sm:text-xs text-blue-700">Configure uma nova rifa</p>
                                    </Button>

                                    <Button
                                        onClick={() => setCurrentPage('campanhas')}
                                        variant="outline"
                                        className="h-auto flex flex-col items-start p-3 sm:p-4 text-left bg-white hover:bg-blue-50 transition-colors"
                                    >
                                        <Ticket size={18} className="text-blue-600 mb-1.5 sm:mb-2" />
                                        <h3 className="font-medium text-blue-900 mb-0.5 text-xs sm:text-sm">Ver campanhas</h3>
                                        <p className="text-[10px] sm:text-xs text-blue-700">Gerencie suas rifas</p>
                                    </Button>

                                    <Button
                                        onClick={() => setCurrentPage('ranking')}
                                        variant="outline"
                                        className="h-auto flex flex-col items-start p-3 sm:p-4 text-left bg-white hover:bg-blue-50 transition-colors"
                                    >
                                        <TrendingUp size={18} className="text-blue-600 mb-1.5 sm:mb-2" />
                                        <h3 className="font-medium text-blue-900 mb-0.5 text-xs sm:text-sm">Ver ranking</h3>
                                        <p className="text-[10px] sm:text-xs text-blue-700">Confira os melhores</p>
                                    </Button>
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
                                            onClick={() => setCurrentPage('campanhas')}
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

                                    {/* Quick Actions for Empty State */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Button
                                            onClick={() => setCurrentPage('tutoriais')}
                                            variant="outline"
                                            className="h-auto flex flex-col items-start p-5 text-left"
                                        >
                                            <BookOpen size={24} className="text-blue-600 mb-3" />
                                            <h4 className="font-medium text-blue-900 mb-1">Ver tutoriais</h4>
                                            <p className="text-sm text-blue-700">Aprenda a usar a plataforma</p>
                                        </Button>

                                        <Button
                                            onClick={() => setCurrentPage('suporte')}
                                            variant="outline"
                                            className="h-auto flex flex-col items-start p-5 text-left"
                                        >
                                            <MessageSquare size={24} className="text-blue-600 mb-3" />
                                            <h4 className="font-medium text-blue-900 mb-1">Fale conosco</h4>
                                            <p className="text-sm text-blue-700">Tire suas dúvidas</p>
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                /* Normal State - Com atividades */
                                <>
                                    <div className="mb-6">
                                        <h1 className="text-2xl font-semibold text-blue-900 mb-1">
                                            Olá, {user.name}
                                        </h1>
                                        <p className="text-blue-700">
                                            Aqui está um resumo das suas campanhas
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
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
                                                <p className="text-sm text-blue-700">Participantes</p>
                                                <Users size={18} className="text-blue-400" />
                                            </div>
                                            <p className="text-2xl font-semibold text-blue-900">{stats.totalParticipants}</p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </>
                    )}

                    {currentPage === 'campanhas' && (
                        <CampaignsPage />
                    )}

                    {currentPage === 'configuracoes' && (
                        <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-8">
                            <h1 className="text-3xl font-bold text-blue-900 mb-6">Configurações</h1>
                            <p className="text-blue-700">Painel de configurações em desenvolvimento...</p>
                        </div>
                    )}

                    {currentPage === 'tutoriais' && (
                        <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-8">
                            <h1 className="text-3xl font-bold text-blue-900 mb-6">Tutoriais</h1>
                            <p className="text-blue-700">Biblioteca de tutoriais em desenvolvimento...</p>
                        </div>
                    )}

                    {currentPage === 'suporte' && (
                        <SupportPage />
                    )}

                    {currentPage === 'sugestoes' && (
                        <SuggestionPage />
                    )}
                </main>
            </div>

            {/* Modal de Boas-Vindas - Beta */}
            <WelcomeModal isOpen={showWelcomeModal} onClose={handleCloseBetaModal} />
        </div>
    );
}
