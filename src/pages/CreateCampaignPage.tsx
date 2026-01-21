import { useState } from 'react';
import { Database, Instagram, TrendingUp, DollarSign, CreditCard, Receipt, Upload, FileText, Target, Settings, CheckCircle2, Eye, Calendar, ArrowLeft } from 'lucide-react';
import DateTimePicker from '../components/DateTimePicker';
import ToggleSwitch from '../components/ToggleSwitch';
import RichTextEditor from '../components/RichTextEditor';
import { useRaffles, Raffle } from '../context/RaffleContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { createRaffle, CreateRafflePayload } from '../services/raffleService';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

interface DrawOption {
    id: string;
    label: string;
    icon: JSX.Element;
    description: string;
}

type FormStep = 1 | 2 | 3 | 4;

interface FormData {
    // Etapa 1
    title: string;
    quotas: string;
    quotaValue: string;
    drawMethod: string;

    // Etapa 2
    description: string;
    hasDrawDate: boolean;
    drawDate: string;
    drawTime: string;
    coverImage: string;

    // Etapa 3
    phoneNumber: string;
    showWinnerPublicly: boolean;
    autoReserve: boolean;
    paymentMethods: string[];
    isPublic: boolean;

    // Etapa 4
    acceptTerms: boolean;
}

export default function CreateCampaignPage() {
    const navigate = useNavigate();

    const { addRaffle } = useRaffles();
    const { success, error } = useToast();
    const { getToken } = useAuth();
    const [currentStep, setCurrentStep] = useState<FormStep>(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        title: '',
        quotas: '',
        quotaValue: 'R$ 0,00',
        drawMethod: '',
        description: '',
        hasDrawDate: false,
        drawDate: '',
        drawTime: '',
        coverImage: '',
        phoneNumber: '',
        showWinnerPublicly: true,
        autoReserve: false,
        paymentMethods: [],
        isPublic: true,
        acceptTerms: false,
    });

    const drawOptions: DrawOption[] = [
        {
            id: 'loteria_federal',
            label: 'Loteria Federal',
            description: 'Com a seguraça da Caixa',
            icon: <Database size={32} />,
        },
        {
            id: 'instagram-live',
            label: 'Instagram Live',
            description: 'Transmita ao vivo',
            icon: <Instagram size={32} />,
        },
        {
            id: 'sorteador-online',
            label: 'Sorteador Online',
            description: 'Automático e transparente',
            icon: <TrendingUp size={32} />,
        },
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    // Máscara para valor monetário (R$ 0,00)
    const formatCurrency = (value: string): string => {
        const numericOnly = value.replace(/\D/g, '');
        if (numericOnly.length === 0) return 'R$ 0,00';

        // Converte para número em centavos
        const amountInCents = parseInt(numericOnly, 10);
        const reais = Math.floor(amountInCents / 100);
        const cents = amountInCents % 100;

        // Formata com separador de milhares
        const formattedReais = reais.toLocaleString('pt-BR');
        const formattedCents = cents.toString().padStart(2, '0');

        return `R$ ${formattedReais},${formattedCents}`;
    };

    const handleQuotaValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatCurrency(e.target.value);
        setFormData(prev => ({
            ...prev,
            quotaValue: formatted,
        }));
    };

    // Máscara para telefone ((XX) XXXXX-XXXX)
    const formatPhone = (value: string): string => {
        const numericOnly = value.replace(/\D/g, '');
        if (numericOnly.length === 0) return '';
        if (numericOnly.length <= 2) return `(${numericOnly}`;
        if (numericOnly.length <= 7) return `(${numericOnly.slice(0, 2)}) ${numericOnly.slice(2)}`;
        return `(${numericOnly.slice(0, 2)}) ${numericOnly.slice(2, 7)}-${numericOnly.slice(7, 11)}`;
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhone(e.target.value);
        setFormData(prev => ({
            ...prev,
            phoneNumber: formatted,
        }));
    };

    const handleDrawMethodSelect = (methodId: string) => {
        setFormData(prev => ({
            ...prev,
            drawMethod: methodId,
        }));
    };

    const handlePaymentMethodToggle = (method: string) => {
        setFormData(prev => ({
            ...prev,
            paymentMethods: prev.paymentMethods.includes(method)
                ? prev.paymentMethods.filter(m => m !== method)
                : [...prev.paymentMethods, method],
        }));
    };

    const nextStep = () => {
        if (currentStep < 4) {
            setCurrentStep((currentStep + 1) as FormStep);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep((currentStep - 1) as FormStep);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isStep4Valid) {
            return;
        }

        setIsSubmitting(true);

        try {
            const ticketPrice = parseFloat(
                formData.quotaValue
                    .replace('R$', '')
                    .replace(/\./g, '')
                    .replace(',', '.')
                    .trim()
            );

            // Mapeia os métodos de pagamento para uppercase
            const paymentMethodsMap: Record<string, string> = {
                'pix': 'PIX',
                'credito': 'CREDIT_CARD',
                'debito': 'DEBIT_CARD',
                'boleto': 'BOLETO'
            };

            // Mapeia os métodos de sorteio para os valores aceitos pela API
            const drawMethodMap: Record<string, string> = {
                'loteria_federal': 'LOTERIA_FEDERAL',
                'instagram-live': 'LIVE_DRAW',
                'sorteador-online': 'ONLINE_SORTER'
            };

            // Prepara o payload para a API
            let drawDateISO = new Date().toISOString();
            if (formData.drawDate) {
                const [year, month, day] = formData.drawDate.split('-');
                const timeParts = formData.drawTime ? formData.drawTime.split(':') : ['00', '00', '00'];
                const hour = timeParts[0] || '00';
                const minute = timeParts[1] || '00';
                const second = timeParts[2] || '00';
                drawDateISO = `${year}-${month}-${day}T${hour}:${minute}:${second}Z`;
            }

            const payload: CreateRafflePayload = {
                title: formData.title,
                totalTickets: parseInt(formData.quotas, 10),
                ticketPrice: ticketPrice,
                description: formData.description,
                hasDrawDate: formData.hasDrawDate,
                drawDate: drawDateISO,
                drawTime: formData.drawTime || '00:00:00',
                coverImage: formData.coverImage || '',
                contactPhoneNumber: formData.phoneNumber,
                isPublic: formData.isPublic,
                showWinnerPublicly: formData.showWinnerPublicly,
                paymentMethods: formData.paymentMethods.map(method =>
                    paymentMethodsMap[method] || method.toUpperCase()
                ),
                drawMethod: drawMethodMap[formData.drawMethod] || formData.drawMethod.toUpperCase()
            };

            // TODO: Substituir por userId real do contexto de autenticação
            const token = await getToken();
            if (!token) {
                error('Você precisa estar autenticado para criar uma campanha');
                setIsSubmitting(false);
                return;
            }

            const response = await createRaffle(payload, token);

            addRaffle({
                id: response.id,
                slug: response.slug,
                ...formData,
                createdAt: response.createdAt,
            });

            success('Campanha publicada com sucesso! 🎉');

            setCurrentStep(1);
            setFormData({
                title: '',
                quotas: '',
                quotaValue: 'R$ 0,00',
                drawMethod: 'random',
                description: '',
                hasDrawDate: false,
                drawDate: '',
                drawTime: '',
                coverImage: '',
                phoneNumber: '',
                showWinnerPublicly: false,
                autoReserve: false,
                paymentMethods: ['pix'],
                isPublic: false,
                acceptTerms: false,
            });

            // Abre a rifa criada em nova aba para não perder o estado atual
            const raffleUrl = `${window.location.origin}/rifa/${response.slug || response.id}`;
            window.open(raffleUrl, '_blank', 'noopener,noreferrer');
        } catch (err) {
            console.error('Erro ao criar rifa:', err);
            error(err instanceof Error ? err.message : 'Erro ao publicar campanha. Tente novamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const isStep1Valid = formData.title && formData.quotas && formData.quotaValue && formData.drawMethod;
    const isStep2Valid = formData.description && (!formData.hasDrawDate || (formData.drawDate && formData.drawTime));
    const isStep3Valid = formData.phoneNumber && formData.paymentMethods.length > 0;
    const isStep4Valid = formData.acceptTerms;

    const steps = [
        { number: 1, title: 'Informações Básicas', icon: <FileText size={20} /> },
        { number: 2, title: 'Detalhes da Rifa', icon: <Target size={20} /> },
        { number: 3, title: 'Configurações', icon: <Settings size={20} /> },
        { number: 4, title: 'Revisão Final', icon: <CheckCircle2 size={20} /> },
    ];

    return (
        <div className="w-full max-w-4xl mx-auto px-1 sm:px-4">
            <div className="mb-4">
                <Button
                    onClick={() => navigate('/app/campanhas')}
                    variant="ghost"
                    className="text-blue-600 hover:text-blue-800"
                >
                    <ArrowLeft size={20}/> Voltar para campanhas
                </Button>
            </div>

            {/* Progress Indicator */}
            <div className="mb-6 sm:mb-8">
                {/* Mobile: Compact Progress */}
                <div className="sm:hidden mb-4">
                    <div className="flex items-center justify-between text-xs text-blue-700 mb-2">
                        <span className="font-semibold">Etapa {currentStep} de 4</span>
                        <span>{steps[currentStep - 1].title}</span>
                    </div>
                    <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                            style={{ width: `${(currentStep / 4) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Desktop: Full Progress */}
                <div className="hidden sm:flex items-center justify-between mb-6">
                    {steps.map((step, index) => (
                        <div key={step.number} className="flex items-center flex-1">
                            <div className="flex flex-col items-center flex-1">
                                <div
                                    className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${currentStep === step.number
                                            ? 'bg-brand-principal text-white scale-110 shadow-lg'
                                            : currentStep > step.number
                                                ? 'bg-green-500 text-white'
                                                : 'bg-blue-100 text-blue-400'
                                        }`}
                                >
                                    {currentStep > step.number ? <CheckCircle2 size={20} /> : step.icon}
                                </div>
                                <p
                                    className={`text-xs mt-2 text-center font-medium ${currentStep === step.number ? 'text-blue-900' : 'text-blue-600'
                                        }`}
                                >
                                    {step.title}
                                </p>
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`h-1 flex-1 mx-2 rounded transition-all ${currentStep > step.number ? 'bg-green-500' : 'bg-blue-200'
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-6 sm:mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">
                    {steps[currentStep - 1].title}
                </h1>
                <p className="text-sm sm:text-base text-blue-700">
                    {currentStep === 1 && 'Vamos começar com as informações principais da sua rifa'}
                    {currentStep === 2 && 'Agora adicione mais detalhes para atrair participantes'}
                    {currentStep === 3 && 'Configure as opções de pagamento e preferências'}
                    {currentStep === 4 && 'Revise tudo antes de publicar sua campanha'}
                </p>
            </div>

            {/* Aviso Beta */}
            <div className="mb-6 bg-orange-50 border-2 border-orange-200 rounded-xl p-4 flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    β
                </div>
                <div className="flex-1">
                    <p className="text-sm font-semibold text-orange-900 mb-1">Versão Beta - Em Desenvolvimento</p>
                    <p className="text-xs text-orange-800">
                        Esta funcionalidade está em fase de testes. Recomendamos não utilizar para campanhas oficiais ainda.
                        Seu feedback é muito importante para melhorarmos!
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* ETAPA 1: Informações Básicas */}
                {currentStep === 1 && (
                    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                        {/* Título */}
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">
                                Título da Campanha *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                placeholder="Ex: Rifa do iPhone 15 Pro Max"
                                className="w-full px-4 py-3.5 sm:py-3 text-base border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-blue-900 placeholder-blue-400"
                            />
                        </div>

                        {/* Quantidade de cotas e Valor da cota */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <div>
                                <label className="block text-sm font-medium text-blue-900 mb-2">
                                    Quantidade de cotas *
                                </label>
                                <select
                                    name="quotas"
                                    value={formData.quotas}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 sm:py-3 text-base border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-blue-900"
                                >
                                    <option value="">Escolha uma opção</option>
                                    <option value="10">10 cotas</option>
                                    <option value="25">25 cotas</option>
                                    <option value="50">50 cotas</option>
                                    <option value="100">100 cotas</option>
                                    <option value="250">250 cotas</option>
                                    <option value="500">500 cotas</option>
                                    <option value="1000">1000 cotas</option>
                                    <option value="2000">2000 cotas</option>
                                    <option value="3000">3000 cotas</option>
                                    <option value="4000">4000 cotas</option>
                                    <option value="5000">5000 cotas</option>
                                    <option value="6000">6000 cotas</option>
                                    <option value="7000">7000 cotas</option>
                                    <option value="8000">8000 cotas</option>
                                    <option value="9000">9000 cotas</option>
                                    <option value="10000">10000 cotas</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-900 mb-2">
                                    Valor da cota *
                                </label>
                                <input
                                    type="text"
                                    name="quotaValue"
                                    value={formData.quotaValue}
                                    onChange={handleQuotaValueChange}
                                    placeholder="R$ 0,00"
                                    className="w-full px-4 py-3.5 sm:py-3 text-base border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-blue-900 placeholder-blue-400"
                                />
                            </div>
                        </div>

                        {/* Por onde será feito o sorteio */}
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-3">
                                Por onde será feito o sorteio? *
                            </label>
                            <div className="flex flex-wrap gap-3">
                                {drawOptions.map(option => (
                                    <button
                                        key={option.id}
                                        type="button"
                                        onClick={() => handleDrawMethodSelect(option.id)}
                                        className={`flex-1 min-w-[200px] p-4 sm:p-5 rounded-xl border-2 transition-all flex items-center gap-4 min-h-[70px] ${formData.drawMethod === option.id
                                                ? 'border-blue-500 bg-blue-100 text-blue-900 shadow-lg'
                                                : 'border-blue-200 bg-white text-blue-700 active:bg-blue-50'
                                            }`}
                                    >
                                        <div className={`flex-shrink-0 ${formData.drawMethod === option.id ? 'text-blue-600' : 'text-blue-400'}`}>
                                            {option.icon}
                                        </div>
                                        <div className="text-left flex-1">
                                            <p className="font-semibold text-base">{option.label}</p>
                                            <p className="text-xs sm:text-sm opacity-75">{option.description}</p>
                                        </div>
                                        {formData.drawMethod === option.id && (
                                            <div className="flex-shrink-0 text-blue-600 text-xl">✓</div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Taxa de publicação */}
                        <div className="bg-white border-2 border-blue-200 rounded-xl p-4 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                                <div>
                                    <h3 className="font-semibold text-blue-900 mb-1 text-base">Taxas de publicação</h3>
                                    <p className="text-xs sm:text-sm text-blue-600">Confira os custos da sua campanha</p>
                                </div>
                                <button type="button" className="text-blue-600 text-sm font-medium hover:text-blue-700 self-start">
                                    Ver taxas
                                </button>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-blue-700">Taxa de publicação</span>
                                    <span className="font-semibold text-red-500">- R$ 7,00</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-blue-700">Arrecadação estimada</span>
                                    <span className="font-semibold text-green-500">
                                        + R$ {formData.quotas && formData.quotaValue
                                            ? (Number(formData.quotas) * Number(formData.quotaValue.replace(',', '.').replace('R$', ''))).toFixed(2).replace('.', ',')
                                            : '0,00'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ETAPA 2: Detalhes da Rifa */}
                {currentStep === 2 && (
                    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                        {/* Descrição */}
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">
                                Descrição da Campanha *
                            </label>
                            <RichTextEditor
                                value={formData.description}
                                onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
                                placeholder="Descreva o prêmio, regras e qualquer informação importante..."
                            />
                            <p className="text-xs text-blue-600 mt-1.5">
                                Uma boa descrição aumenta as chances de venda
                            </p>
                        </div>

                        {/* Data e hora do sorteio */}
                        <div>
                            <ToggleSwitch
                                checked={formData.hasDrawDate}
                                onChange={(checked) => setFormData(prev => ({ ...prev, hasDrawDate: checked }))}
                                label="Informar data"
                                info="Ative para definir data e horário do sorteio"
                            />

                            {formData.hasDrawDate && (
                                <div className="mt-4 animate-fadeIn">
                                    <DateTimePicker
                                        selectedDate={formData.drawDate}
                                        selectedTime={formData.drawTime}
                                        onDateChange={(date) => setFormData(prev => ({ ...prev, drawDate: date }))}
                                        onTimeChange={(time) => setFormData(prev => ({ ...prev, drawTime: time }))}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Imagem de capa */}
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">
                                Imagem de Capa (opcional)
                            </label>
                            <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50 hover:bg-blue-100 transition-all cursor-pointer">
                                <Upload className="mx-auto h-12 w-12 text-blue-400 mb-3" />
                                <p className="text-sm text-blue-700 font-medium mb-1">
                                    Clique para adicionar uma imagem
                                </p>
                                <p className="text-xs text-blue-600">PNG, JPG ou GIF até 5MB</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* ETAPA 3: Configurações */}
                {currentStep === 3 && (
                    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                        {/* Número de celular */}
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-2">
                                Número de WhatsApp para Contato *
                            </label>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    className="px-4 py-3.5 sm:py-3 border-2 border-blue-200 rounded-lg bg-white text-blue-900 font-medium text-base focus:outline-none active:border-blue-400 transition-all"
                                >
                                    BR
                                </button>
                                <input
                                    type="text"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handlePhoneChange}
                                    placeholder="(11) 99999-9999"
                                    maxLength={15}
                                    className="flex-1 px-4 py-3.5 sm:py-3 text-base border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-blue-900 placeholder-blue-400"
                                />
                            </div>
                        </div>

                        {/* Métodos de Pagamento */}
                        <div>
                            <label className="block text-sm font-medium text-blue-900 mb-3">
                                Formas de Pagamento Aceitas *
                            </label>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { id: 'pix', label: 'PIX', icon: <DollarSign size={24} /> },
                                    { id: 'credito', label: 'Cartão de Crédito', icon: <CreditCard size={24} /> },
                                    { id: 'debito', label: 'Cartão de Débito', icon: <CreditCard size={24} /> },
                                    { id: 'boleto', label: 'Boleto', icon: <Receipt size={24} /> },
                                ].map(method => (
                                    <button
                                        key={method.id}
                                        type="button"
                                        onClick={() => handlePaymentMethodToggle(method.id)}
                                        className={`p-4 sm:p-5 rounded-xl border-2 transition-all flex items-center gap-3 min-h-[60px] ${formData.paymentMethods.includes(method.id)
                                                ? 'border-blue-500 bg-blue-100 text-blue-900 shadow-md'
                                                : 'border-blue-200 bg-white text-blue-700 active:bg-blue-50'
                                            }`}
                                    >
                                        <span className="flex-shrink-0">{method.icon}</span>
                                        <span className="font-medium text-base flex-1 text-left">{method.label}</span>
                                        {formData.paymentMethods.includes(method.id) && (
                                            <span className="text-blue-600 text-xl flex-shrink-0">✓</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Opções Adicionais */}
                        <div className="bg-white border-2 border-blue-200 rounded-xl p-4 sm:p-6 space-y-4">
                            <h3 className="font-semibold text-blue-900 mb-3 text-base">Preferências</h3>

                            <ToggleSwitch
                                checked={formData.isPublic}
                                onChange={(checked) => setFormData(prev => ({ ...prev, isPublic: checked }))}
                                label="Rifa pública para a comunidade"
                                info="Quando ativado, sua rifa aparece no hall público e qualquer visitante pode visualizar e comprar números."
                            />

                            <ToggleSwitch
                                checked={formData.showWinnerPublicly}
                                onChange={(checked) => setFormData(prev => ({ ...prev, showWinnerPublicly: checked }))}
                                label="Exibir vencedor publicamente"
                                info="O nome do ganhador será mostrado na página da rifa"
                            />

                            <ToggleSwitch
                                checked={formData.autoReserve}
                                onChange={(checked) => setFormData(prev => ({ ...prev, autoReserve: checked }))}
                                label="Reserva automática de números"
                                info="Números serão reservados automaticamente por 30 minutos"
                            />
                        </div>
                    </div>
                )}

                {/* ETAPA 4: Revisão Final */}
                {currentStep === 4 && (
                    <div className="space-y-5 sm:space-y-6 animate-fadeIn">
                        {/* Resumo da Campanha */}
                        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-300 rounded-2xl p-5 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-5 sm:mb-6 flex items-center gap-2">
                                <span>🎉</span>
                                Revise sua Campanha
                            </h3>

                            <div className="grid gap-3 sm:gap-4">
                                <div className="bg-white rounded-xl p-4 border border-blue-200">
                                    <p className="text-xs text-blue-600 mb-1">Título</p>
                                    <p className="text-blue-900 font-semibold">{formData.title}</p>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="bg-white rounded-xl p-4 border border-blue-200">
                                        <p className="text-xs text-blue-600 mb-1">Cotas</p>
                                        <p className="text-blue-900 font-semibold">{formData.quotas} números</p>
                                    </div>
                                    <div className="bg-white rounded-xl p-4 border border-blue-200">
                                        <p className="text-xs text-blue-600 mb-1">Valor por Cota</p>
                                        <p className="text-blue-900 font-semibold">R$ {formData.quotaValue}</p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl p-4 border border-blue-200">
                                    <p className="text-xs text-blue-600 mb-1">Método de Sorteio</p>
                                    <p className="text-blue-900 font-semibold">
                                        {drawOptions.find(o => o.id === formData.drawMethod)?.label}
                                    </p>
                                </div>

                                {formData.hasDrawDate && formData.drawDate && (
                                    <div className="bg-white rounded-xl p-4 border border-blue-200">
                                        <p className="text-xs text-blue-600 mb-1">Data do Sorteio</p>
                                        <p className="text-blue-900 font-semibold">
                                            {new Date(formData.drawDate).toLocaleDateString('pt-BR')} às {formData.drawTime}
                                        </p>
                                    </div>
                                )}

                                <div className="bg-white rounded-xl p-4 border border-blue-200">
                                    <p className="text-xs text-blue-600 mb-1">Formas de Pagamento</p>
                                    <p className="text-blue-900 font-semibold">
                                        {formData.paymentMethods.join(', ').toUpperCase()}
                                    </p>
                                </div>

                                <div className="bg-white rounded-xl p-4 border border-blue-200">
                                    <p className="text-xs text-blue-600 mb-1">Visibilidade</p>
                                    <p className="text-blue-900 font-semibold">
                                        {formData.isPublic ? 'Pública (aparece no hall da comunidade)' : 'Privada (somente quem tiver o link)'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Botão de Preview */}
                        <div className="bg-white border-2 border-blue-200 rounded-xl p-4 sm:p-6">
                            <button
                                type="button"
                                onClick={() => {
                                    const raffleId = 'preview-' + Math.random().toString(36).substring(2, 15);
                                    const raffleData: Raffle = {
                                        id: raffleId,
                                        slug: raffleId,
                                        title: formData.title,
                                        quotas: formData.quotas,
                                        quotaValue: formData.quotaValue,
                                        drawMethod: formData.drawMethod,
                                        description: formData.description,
                                        drawDate: formData.drawDate,
                                        drawTime: formData.drawTime,
                                        phoneNumber: formData.phoneNumber,
                                        paymentMethods: formData.paymentMethods,
                                        isPublic: formData.isPublic,
                                        createdAt: new Date().toISOString(),
                                    };
                                    addRaffle(raffleData);
                                    const previewUrl = `${window.location.origin}/rifa/${raffleId}`;
                                    window.open(previewUrl, '_blank', 'noopener,noreferrer');
                                }}
                                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-500 hover:bg-brand-principal text-white rounded-lg font-semibold transition-all shadow-md"
                            >
                                <Eye size={20} />
                                Visualizar como Cliente
                            </button>
                            <p className="text-xs text-blue-600 text-center mt-2">
                                Veja como sua rifa aparecerá para os participantes
                            </p>
                        </div>

                        {/* Toggle de aceitar termos */}
                        <div className="bg-white border-2 border-blue-200 rounded-xl p-4 sm:p-6">
                            <ToggleSwitch
                                checked={formData.acceptTerms}
                                onChange={(checked) => setFormData(prev => ({ ...prev, acceptTerms: checked }))}
                                label="Aceitar termos"
                                info={
                                    <span>
                                        Ao criar esta campanha, você aceita nossos{' '}
                                        <a href="#" className="text-blue-600 font-medium hover:underline">
                                            Termos de Uso
                                        </a>
                                        {' '}e a nossa{' '}
                                        <a href="#" className="text-blue-600 font-medium hover:underline">
                                            Política de Privacidade
                                        </a>
                                        .
                                    </span>
                                }
                            />
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-3 pt-5 sm:pt-6 border-t-2 border-blue-200 sticky sm:static bottom-0 left-0 right-0 sm:bg-transparent -mx-3 sm:mx-0 px-3 sm:px-0 pb-3 sm:pb-0">
                    {currentStep > 1 && (
                        <button
                            type="button"
                            onClick={prevStep}
                            className="px-5 sm:px-6 py-3.5 sm:py-3 bg-blue-100 active:bg-blue-200 text-blue-900 rounded-lg font-semibold transition-all text-base min-h-[48px]"
                        >
                            ← Voltar
                        </button>
                    )}

                    {currentStep < 4 ? (
                        <Button
                            type="button"
                            onClick={nextStep}
                            disabled={
                                (currentStep === 1 && !isStep1Valid) ||
                                (currentStep === 2 && !isStep2Valid) ||
                                (currentStep === 3 && !isStep3Valid)
                            }
                            className="ml-auto"
                        >
                            Continuar →
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            disabled={!isStep4Valid || isSubmitting}
                            variant="primary"
                            size="lg"
                            className="ml-auto bg-green-500 hover:bg-green-600 active:bg-green-700 focus:ring-green-500"
                        >
                            {isSubmitting ? 'Publicando...' : '🚀 Publicar Campanha'}
                        </Button>
                    )}
                </div>
            </form>
        </div>
    );
}
