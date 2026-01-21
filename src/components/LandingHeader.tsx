import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RifeiLogotype } from './icons';
import { useAuth } from '../context/AuthContext';
import { LogOut, User } from 'lucide-react';

export default function LandingHeader() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();
    const [showBetaTooltip, setShowBetaTooltip] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    const handleNavigateToLogin = () => {
        navigate('/entrar');
    };

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate('/');
    };

    const handleNavigateToDashboard = () => {
        navigate('/app');
        setShowUserMenu(false);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-blue-200 shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="flex items-center gap-2">
                            <Link to="/">
                                <RifeiLogotype className="h-8 w-auto text-blue-600" />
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
                                        <p className="text-gray-300">
                                            Estamos em fase de testes. Algumas funcionalidades podem estar em desenvolvimento.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#como-funciona" className="text-blue-700 hover:text-blue-900 transition-colors">
                            Como Funciona
                        </a>
                        <button onClick={() => navigate('/rifas')} className="text-blue-700 hover:text-blue-900 transition-colors">
                            Rifas Ativas
                        </button>
                        <a href="#ganhadores" className="text-blue-700 hover:text-blue-900 transition-colors">
                            Ganhadores
                        </a>
                        <a href="#contato" className="text-blue-700 hover:text-blue-900 transition-colors">
                            Contato
                        </a>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex items-center gap-3">
                        {currentUser ? (
                            <>


                                <button
                                    onClick={() => navigate('/app/campanhas/criar')}
                                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all shadow-md"
                                >
                                    Criar Rifa
                                </button>

                                <div className="relative">
                                    <button
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg transition-all"
                                    >
                                        <User size={18} />
                                        <span className="text-sm font-medium">{currentUser.email?.split('@')[0] || 'Usuário'}</span>
                                    </button>

                                    {showUserMenu && (
                                        <div className="absolute right-0 top-full mt-2 bg-white border border-blue-200 rounded-lg shadow-lg z-50 w-48 overflow-hidden">
                                            <button
                                                onClick={handleNavigateToDashboard}
                                                className="w-full text-left px-4 py-3 text-blue-700 hover:bg-blue-50 transition-colors text-sm font-medium border-b border-blue-100"
                                            >
                                                Meu Dashboard
                                            </button>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium flex items-center gap-2"
                                            >
                                                <LogOut size={16} />
                                                Sair
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleNavigateToLogin}
                                    className="hidden sm:block px-4 py-2 text-blue-700 hover:text-blue-900 transition-colors"
                                >
                                    Entrar
                                </button>
                                <button
                                    onClick={handleNavigateToLogin}
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-brand-principal transition-all shadow-md"
                                >
                                    Criar Rifa
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}
