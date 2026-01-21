import { useState } from 'react';
import { User, Bell, Lock, Globe, Eye, EyeOff, Mail, Phone, Save, Shield } from 'lucide-react';
import Button from '../components/Button';
import ToggleSwitch from '../components/ToggleSwitch';
import TabSelector from '../components/TabSelector';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

type SettingsTab = 'profile' | 'notifications' | 'security' | 'preferences' | 'account';

export default function SettingsPage() {
    const { currentUser } = useAuth();
    const { success, error } = useToast();
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

    // Informações do Perfil
    const [profileName, setProfileName] = useState(currentUser?.displayName || '');
    const [profileEmail] = useState(currentUser?.email || '');
    const [profilePhone, setProfilePhone] = useState('');
    const [profileAddress, setProfileAddress] = useState('');
    const [profileCity, setProfileCity] = useState('');
    const [profileState, setProfileState] = useState('');
    const [profileCep, setProfileCep] = useState('');

    // Notificações
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [pushNotifications, setPushNotifications] = useState(true);
    const [smsNotifications, setSmsNotifications] = useState(false);
    const [marketingEmails, setMarketingEmails] = useState(true);

    // Privacidade
    const [profileVisibility, setProfileVisibility] = useState(true);
    const [showEmail, setShowEmail] = useState(false);
    const [showPhone, setShowPhone] = useState(false);

    // Senha
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Preferências
    const [language, setLanguage] = useState('pt-BR');
    const [timezone, setTimezone] = useState('America/Sao_Paulo');
    const [currency, setCurrency] = useState('BRL');

    const handleSaveProfile = () => {
        success('Perfil atualizado com sucesso!');
    };

    const handleSaveNotifications = () => {
        success('Preferências de notificação atualizadas!');
    };

    const handleSavePrivacy = () => {
        success('Configurações de privacidade atualizadas!');
    };

    const handleChangePassword = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            error('Preencha todos os campos de senha');
            return;
        }
        if (newPassword !== confirmPassword) {
            error('As senhas não coincidem');
            return;
        }
        if (newPassword.length < 6) {
            error('A nova senha deve ter pelo menos 6 caracteres');
            return;
        }
        success('Senha alterada com sucesso!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleSavePreferences = () => {
        success('Preferências atualizadas!');
    };

    const tabs = [
        { id: 'profile', label: 'Perfil' },
        // { id: 'notifications', label: 'Notificações' },
        // { id: 'security', label: 'Segurança' },
        // { id: 'preferences', label: 'Preferências' },
        { id: 'account', label: 'Conta' },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">Configurações</h1>
                <p className="text-blue-700">Gerencie suas informações pessoais e preferências da plataforma</p>
            </div>

            {/* Tabs */}
            <TabSelector
                tabs={tabs}
                activeTab={activeTab}
                onChange={(tabId: string) => setActiveTab(tabId as SettingsTab)}
            />

            {/* Informações do Perfil */}
            {activeTab === 'profile' && (
                <div className="bg-white rounded-xl border border-blue-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <User size={20} className="text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-blue-900">Informações do Perfil</h2>
                            <p className="text-sm text-blue-700">Atualize suas informações pessoais</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Nome completo</label>
                            <input
                                type="text"
                                value={profileName}
                                onChange={(e) => setProfileName(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Seu nome completo"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">E-mail</label>
                            <input
                                type="email"
                                value={profileEmail}
                                disabled
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                            />
                            <p className="text-xs text-blue-600 mt-1">E-mail não pode ser alterado</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Telefone</label>
                            <input
                                type="tel"
                                value={profilePhone}
                                onChange={(e) => setProfilePhone(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="(00) 00000-0000"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">CEP</label>
                            <input
                                type="text"
                                value={profileCep}
                                onChange={(e) => setProfileCep(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="00000-000"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-blue-900 mb-2">Endereço</label>
                            <input
                                type="text"
                                value={profileAddress}
                                onChange={(e) => setProfileAddress(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Rua, número, complemento"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Cidade</label>
                            <input
                                type="text"
                                value={profileCity}
                                onChange={(e) => setProfileCity(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Sua cidade"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Estado</label>
                            <select
                                value={profileState}
                                onChange={(e) => setProfileState(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Selecione</option>
                                <option value="AC">Acre</option>
                                <option value="AL">Alagoas</option>
                                <option value="SP">São Paulo</option>
                                <option value="RJ">Rio de Janeiro</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button onClick={handleSaveProfile} leftIcon={<Save size={18} />}>
                            Salvar alterações
                        </Button>
                    </div>
                </div>
            )}

            {/* Notificações */}
            {activeTab === 'notifications' && (
                <div className="bg-white rounded-xl border border-blue-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Bell size={20} className="text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-blue-900">Notificações</h2>
                            <p className="text-sm text-blue-700">Gerencie como você recebe notificações</p>
                        </div>
                    </div>

                    <div className="space-y-4 mb-6">
                        <div className="flex items-center justify-between py-3 border-b border-blue-100">
                            <div className="flex items-center gap-3">
                                <Mail size={20} className="text-blue-600" />
                                <div>
                                    <p className="font-medium text-blue-900">Notificações por e-mail</p>
                                    <p className="text-sm text-blue-700">Receba atualizações importantes por e-mail</p>
                                </div>
                            </div>
                            <ToggleSwitch checked={emailNotifications} onChange={setEmailNotifications} />
                        </div>

                        <div className="flex items-center justify-between py-3 border-b border-blue-100">
                            <div className="flex items-center gap-3">
                                <Bell size={20} className="text-blue-600" />
                                <div>
                                    <p className="font-medium text-blue-900">Notificações push</p>
                                    <p className="text-sm text-blue-700">Receba notificações no navegador</p>
                                </div>
                            </div>
                            <ToggleSwitch checked={pushNotifications} onChange={setPushNotifications} />
                        </div>

                        <div className="flex items-center justify-between py-3 border-b border-blue-100">
                            <div className="flex items-center gap-3">
                                <Phone size={20} className="text-blue-600" />
                                <div>
                                    <p className="font-medium text-blue-900">Notificações por SMS</p>
                                    <p className="text-sm text-blue-700">Receba alertas importantes por mensagem</p>
                                </div>
                            </div>
                            <ToggleSwitch checked={smsNotifications} onChange={setSmsNotifications} />
                        </div>

                        <div className="flex items-center justify-between py-3">
                            <div className="flex items-center gap-3">
                                <Mail size={20} className="text-blue-600" />
                                <div>
                                    <p className="font-medium text-blue-900">E-mails de marketing</p>
                                    <p className="text-sm text-blue-700">Novidades, promoções e dicas</p>
                                </div>
                            </div>
                            <ToggleSwitch checked={marketingEmails} onChange={setMarketingEmails} />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button onClick={handleSaveNotifications} leftIcon={<Save size={18} />}>
                            Salvar preferências
                        </Button>
                    </div>
                </div>
            )}

            {/* Segurança */}
            {activeTab === 'security' && (
                <div className="space-y-6">
                    {/* Privacidade */}
                    <div className="bg-white rounded-xl border border-blue-200 p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Lock size={20} className="text-blue-600" />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-blue-900">Privacidade</h2>
                                <p className="text-sm text-blue-700">Controle a visibilidade das suas informações</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div className="flex items-center justify-between py-3 border-b border-blue-100">
                                <div>
                                    <p className="font-medium text-blue-900">Perfil público</p>
                                    <p className="text-sm text-blue-700">Permita que outros usuários vejam seu perfil</p>
                                </div>
                                <ToggleSwitch checked={profileVisibility} onChange={setProfileVisibility} />
                            </div>

                            <div className="flex items-center justify-between py-3 border-b border-blue-100">
                                <div>
                                    <p className="font-medium text-blue-900">Mostrar e-mail</p>
                                    <p className="text-sm text-blue-700">Exibir e-mail no perfil público</p>
                                </div>
                                <ToggleSwitch checked={showEmail} onChange={setShowEmail} />
                            </div>

                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="font-medium text-blue-900">Mostrar telefone</p>
                                    <p className="text-sm text-blue-700">Exibir telefone no perfil público</p>
                                </div>
                                <ToggleSwitch checked={showPhone} onChange={setShowPhone} />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button onClick={handleSavePrivacy} leftIcon={<Save size={18} />}>
                                Salvar configurações
                            </Button>
                        </div>
                    </div>

                    {/* Alterar Senha */}
                    <div className="bg-white rounded-xl border border-blue-200 p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Lock size={20} className="text-blue-600" />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-blue-900">Alterar Senha</h2>
                                <p className="text-sm text-blue-700">Mantenha sua conta segura</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-blue-900 mb-2">Senha atual</label>
                                <div className="relative">
                                    <input
                                        type={showCurrentPassword ? 'text' : 'password'}
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        className="w-full px-4 py-2.5 pr-12 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Digite sua senha atual"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
                                    >
                                        {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-900 mb-2">Nova senha</label>
                                <div className="relative">
                                    <input
                                        type={showNewPassword ? 'text' : 'password'}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full px-4 py-2.5 pr-12 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Digite a nova senha"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
                                    >
                                        {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-900 mb-2">Confirmar nova senha</label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full px-4 py-2.5 pr-12 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Confirme a nova senha"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button onClick={handleChangePassword} leftIcon={<Lock size={18} />}>
                                Alterar senha
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Preferências */}
            {activeTab === 'preferences' && (
                <div className="bg-white rounded-xl border border-blue-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Globe size={20} className="text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-blue-900">Preferências</h2>
                            <p className="text-sm text-blue-700">Personalize sua experiência na plataforma</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Idioma</label>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="pt-BR">Português (Brasil)</option>
                                <option value="en-US">English (US)</option>
                                <option value="es-ES">Español</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Fuso horário</label>
                            <select
                                value={timezone}
                                onChange={(e) => setTimezone(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="America/Sao_Paulo">Brasília (UTC-3)</option>
                                <option value="America/Manaus">Manaus (UTC-4)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">Moeda</label>
                            <select
                                value={currency}
                                onChange={(e) => setCurrency(e.target.value)}
                                className="w-full px-4 py-2.5 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="BRL">Real (R$)</option>
                                <option value="USD">Dólar (US$)</option>
                                <option value="EUR">Euro (€)</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button onClick={handleSavePreferences} leftIcon={<Save size={18} />}>
                            Salvar preferências
                        </Button>
                    </div>
                </div>
            )}

            {/* Zona de Perigo */}
            {activeTab === 'account' && (
                <div className="bg-white rounded-xl border-2 border-red-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <Shield size={20} className="text-red-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-red-900">Zona de Perigo</h2>
                            <p className="text-sm text-red-700">Ações irreversíveis na sua conta</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                            <h3 className="font-semibold text-red-900 mb-2">Excluir conta permanentemente</h3>
                            <p className="text-sm text-red-700 mb-4">
                                Esta ação é irreversível. Todos os seus dados, rifas e histórico serão permanentemente excluídos.
                            </p>
                            <Button variant="outline" className="border-red-600 text-red-800 hover:bg-red-100">
                                Excluir conta
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
