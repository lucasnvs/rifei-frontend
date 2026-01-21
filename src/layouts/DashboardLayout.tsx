import { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Clock, Ticket, BookOpen, MessageSquare, Lightbulb, Settings } from 'lucide-react';
import DashboardHeader from '../components/DashboardHeader';
import Sidebar, { SidebarGroup } from '../components/Sidebar';
import ServerStatusBanner from '../components/ServerStatusBanner';
import { WelcomeModal } from '../components/WelcomeModal';
import { useAuth, setAuthServerErrorCallback } from '../context/AuthContext';
import { useServerStatus } from '../context/ServerStatusContext';
import { setServerErrorCallback } from '../services/raffleService';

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

export default function DashboardLayout() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const serverStatus = useServerStatus();

    useEffect(() => {
        setServerErrorCallback(() => {
            serverStatus.markAsOffline();
        });

        setAuthServerErrorCallback(() => {
            serverStatus.markAsOffline();
        });
    }, []);

    useEffect(() => {
        setShowWelcomeModal(shouldShowBetaModal());
    }, []);

    const user = {
        name: currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Usuário',
        email: currentUser?.email || 'Falha ao encontrar email'
    };

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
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
                    path: '/app'
                },
                {
                    id: 'campanhas',
                    label: 'Campanhas',
                    icon: <Ticket size={20} />,
                    path: '/app/campanhas'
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
                    path: '/app/tutoriais'
                },
                {
                    id: 'suporte',
                    label: 'Suporte',
                    icon: <MessageSquare size={20} />,
                    path: '/app/suporte'
                },
                {
                    id: 'configuracoes',
                    label: 'Configurações',
                    icon: <Settings size={20} />,
                    path: '/app/configuracoes'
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
                    path: '/app/sugestoes'
                },
            ]
        },
    ];

    return (
        <div className="h-screen flex flex-col overflow-hidden">
            <ServerStatusBanner />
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
                <main className="flex-1 px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8 overflow-y-auto bg-blue-50">
                    <Outlet />
                </main>
            </div>

            {/* Modal de Boas-Vindas - Beta */}
            <WelcomeModal isOpen={showWelcomeModal} onClose={handleCloseBetaModal} />
        </div>
    );
}
