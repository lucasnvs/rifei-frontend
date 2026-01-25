import { useState } from 'react';
import { Menu, Settings, LogOut, ChevronDown } from 'lucide-react';
import { WineraLogotype } from './icons';
import { Link, useNavigate } from 'react-router-dom';

interface DashboardHeaderProps {
    user: { name: string; email: string };
    onMenuClick: () => void;
    onLogout: () => void;
}

export default function DashboardHeader({ user, onMenuClick, onLogout }: DashboardHeaderProps) {
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [showBetaTooltip, setShowBetaTooltip] = useState(false);
    const navigate = useNavigate();

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .slice(0, 2)
            .map(part => part[0].toUpperCase())
            .join('');
    };

    return (
        <header className="bg-white border-b border-blue-200 shadow-sm sticky top-0 z-50">
            <nav className="px-3 sm:px-4 lg:px-8">
                <div className="flex items-center justify-between h-14 sm:h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        {/* Menu Hambúrguer - Apenas Mobile */}
                        <button
                            onClick={onMenuClick}
                            className="md:hidden p-2 -ml-2 text-blue-900 active:bg-blue-100 rounded-lg transition-colors"
                            aria-label="Abrir menu"
                        >
                            <Menu size={24} />
                        </button>

                        <Link to="/">
                            <WineraLogotype className="h-7 sm:h-8 w-auto text-blue-600" />
                        </Link>
                        <div className="relative">
                            <span
                                className="ml-1 px-2 py-0.5 text-xs font-bold bg-orange-500 text-white rounded-full cursor-help"
                                onMouseEnter={() => setShowBetaTooltip(true)}
                                onMouseLeave={() => setShowBetaTooltip(false)}
                            >
                                BETA
                            </span>
                            {showBetaTooltip && (
                                <div className="absolute left-0 top-full mt-2 w-64 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-lg z-50">
                                    <div className="absolute -top-1 left-4 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                                    <p className="font-semibold mb-1">Versão Beta</p>
                                    <p className="text-gray-300">Estamos em fase de testes. Algumas funcionalidades podem estar em desenvolvimento.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* User Menu - Desktop and Mobile */}
                    <div className="flex items-center gap-2 sm:gap-3 relative">
                        {/* User Avatar and Name */}
                        <button
                            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors"
                        >
                            {/* Avatar simples */}
                            <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm">
                                {/* {getInitials(user.name)} */}
                                {getInitials('Plataforma Winera')}
                            </div>

                            {/* Nome e email */}
                            <div className="text-left hidden sm:block">
                                {/* <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.email}</p> */}
                                <p className="text-sm font-medium text-gray-900">Plataforma Winera</p>
                                <p className="text-xs text-gray-500">adm@winera.com</p>
                            </div>

                            {/* Ícone de dropdown */}
                            <ChevronDown
                                size={14}
                                className={`text-gray-400 transition-transform duration-300 hidden sm:block ${isUserMenuOpen ? 'transform rotate-180' : ''
                                    }`}
                            />
                        </button>

                        {/* User Dropdown Menu */}
                        {isUserMenuOpen && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50 overflow-hidden">
                                {/* Header com info do usuário */}
                                <div className="border-b border-gray-100 p-3">
                                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                </div>

                                {/* Menu items */}
                                <div className="py-1">
                                    <button
                                        onClick={() => {
                                            navigate('/app/configuracoes');
                                            setIsUserMenuOpen(false);
                                        }}
                                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                                    >
                                        <Settings size={16} />
                                        Configurações
                                    </button>

                                    <button
                                        onClick={() => {
                                            onLogout();
                                            setIsUserMenuOpen(false);
                                        }}
                                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors border-t border-gray-100"
                                    >
                                        <LogOut size={16} />
                                        Sair
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Overlay para fechar menu quando clica fora */}
                        {isUserMenuOpen && (
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsUserMenuOpen(false)}
                            />
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}
