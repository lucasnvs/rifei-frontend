import { useLocation, useParams } from 'react-router-dom';
import { Calendar, Ticket, ArrowLeft, Search, Shuffle, Copy, Share2, MessageCircle, Facebook, Instagram } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRaffles } from '../context/RaffleContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { purchaseTickets, getSoldTickets } from '../services/raffleService';
import Button from '../components/Button';
import { WineraLogotype } from '../components/icons';

type FilterType = 'todos' | 'disponiveis' | 'reservados' | 'comprados' | 'meus';

interface RaffleData {
    id?: string;
    slug?: string;
    title: string;
    quotas: string;
    quotaValue: string;
    drawMethod: string;
    description: string;
    drawDate: string;
    drawTime: string;
    phoneNumber: string;
    paymentMethods: string[];
    isPublic?: boolean;
    createdAt?: string;
}

export default function RafflePublicPage() {
    const params = useParams();
    const slug = params.slug || params.id;
    const location = useLocation();
    const { getRaffleById, getRaffleBySlug } = useRaffles();
    const { success: showSuccess, error: showError } = useToast();
    const { getToken } = useAuth();
    const locationData = location.state as RaffleData | undefined;
    const storedRaffle = slug ? getRaffleBySlug(slug) || getRaffleById(slug) : undefined;
    const raffleData = locationData || storedRaffle;
    const raffleId = raffleData?.id || slug || '';
    
    const raffleUrl = `${window.location.origin}/rifa/${raffleData?.slug || slug || ''}`;
    const raffleTitle = raffleData?.title || 'Rifa';
    const raffleCode = raffleData?.slug || slug || '';
    
    const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentFilter, setCurrentFilter] = useState<FilterType>('disponiveis');
    const [currentPage, setCurrentPage] = useState(1);
    const numbersPerPage = 100;
    
    const totalQuotas = parseInt(raffleData?.quotas || '100', 10);
    const [soldNumbers, setSoldNumbers] = useState<number[]>([]);
    const [reservedNumbers, setReservedNumbers] = useState<number[]>([]);
    
    const toggleNumber = (num: number) => {
        if (selectedNumbers.includes(num)) {
            setSelectedNumbers(selectedNumbers.filter(n => n !== num));
        } else {
            setSelectedNumbers([...selectedNumbers, num]);
        }
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(raffleUrl);
            showSuccess('Link copiado!');
        } catch (err) {
            console.error('Erro ao copiar', err);
            showError('Erro ao copiar o link');
        }
    };

    const handleShareWhatsApp = () => {
        const text = `Confira a rifa: ${raffleTitle}\n\n${raffleUrl}`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    const handleShareFacebook = () => {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(raffleUrl)}&quote=${encodeURIComponent(raffleTitle)}`;
        window.open(facebookUrl, '_blank', 'noopener,noreferrer');
    };

    const handleShareInstagram = () => {
        showSuccess('Copie o link e compartilhe no Instagram!');
        handleCopyLink();
    };

    // Load sold tickets for this raffle to reflect availability
    useEffect(() => {
        const loadSold = async () => {
            try {
                if (!raffleId) return;
                const res = await getSoldTickets(raffleId);
                setSoldNumbers(res?.numbers || []);
            } catch (err) {
                // Keep UI functional even if this fails
                console.error('Erro ao carregar números vendidos', err);
            }
        };
        loadSold();
    }, [raffleId]);

    const finalizePurchase = async () => {
        try {
            if (!raffleId) {
                showError('Rifa inválida.');
                return;
            }
            if (selectedNumbers.length === 0) {
                showError('Selecione pelo menos um número.');
                return;
            }
            const token = await getToken();
            if (!token) {
                showError('Você precisa estar autenticado para comprar.');
                return;
            }

            await purchaseTickets(raffleId, selectedNumbers, token);

            // Mark as purchased locally and clear selection
            setSoldNumbers(prev => Array.from(new Set([...prev, ...selectedNumbers])));
            setSelectedNumbers([]);
            showSuccess('Compra realizada com sucesso!');
        } catch (err) {
            console.error('Erro na compra', err);
            showError('Não foi possível finalizar a compra.');
        }
    };

    const selectRandomNumbers = (count: number) => {
        const available = Array.from({ length: totalQuotas }, (_, i) => i + 1)
            .filter(n => !soldNumbers.includes(n) && !reservedNumbers.includes(n) && !selectedNumbers.includes(n));
        
        const randomSelection = [];
        for (let i = 0; i < Math.min(count, available.length); i++) {
            const randomIndex = Math.floor(Math.random() * available.length);
            randomSelection.push(available[randomIndex]);
            available.splice(randomIndex, 1);
        }
        
        setSelectedNumbers([...selectedNumbers, ...randomSelection]);
    };

    // Filtra números baseado na busca e filtro ativo
    const getFilteredNumbers = () => {
        let numbers = Array.from({ length: totalQuotas }, (_, i) => i + 1);
        
        // Aplica filtro de categoria
        switch (currentFilter) {
            case 'disponiveis':
                numbers = numbers.filter(n => !soldNumbers.includes(n) && !reservedNumbers.includes(n));
                break;
            case 'reservados':
                numbers = reservedNumbers;
                break;
            case 'comprados':
                numbers = soldNumbers;
                break;
            case 'meus':
                numbers = selectedNumbers;
                break;
            // 'todos' não filtra
        }
        
        // Aplica busca
        if (searchTerm) {
            const search = searchTerm.padStart(4, '0');
            numbers = numbers.filter(n => n.toString().padStart(4, '0').includes(search));
        }
        
        return numbers;
    };

    const filteredNumbers = getFilteredNumbers();
    const totalPages = Math.ceil(filteredNumbers.length / numbersPerPage);
    const paginatedNumbers = filteredNumbers.slice(
        (currentPage - 1) * numbersPerPage,
        currentPage * numbersPerPage
    );

    const availableCount = totalQuotas - soldNumbers.length - reservedNumbers.length;
    const myNumbersCount = selectedNumbers.length;

    if (!raffleData) {
        return (
            <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl p-8 max-w-md text-center">
                    <h1 className="text-2xl font-bold text-blue-900 mb-4">Rifa não encontrada</h1>
                    <p className="text-blue-700 mb-6">Esta rifa não existe ou foi removida.</p>
                    <a href="/" className="px-6 py-3 bg-brand-principal text-white rounded-lg font-semibold">
                        Voltar ao Início
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-blue-50">
            {/* Header */}
            <header className="bg-white border-b-2 border-blue-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
                    <WineraLogotype />
                    <a href="/" className="flex items-center gap-1 sm:gap-2 text-blue-700 hover:text-blue-900 font-medium text-sm sm:text-base">
                        <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
                        <span className="hidden sm:inline">Voltar</span>
                    </a>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
                {/* Seção Principal - Identidade da Rifa */}
                <div className="bg-white rounded-xl shadow-md border border-blue-150 overflow-hidden mb-6">
                    {/* Imagem de Capa - Proporcionada */}
                    <div className="w-full h-24 sm:h-32 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center relative overflow-hidden">
                        <Ticket size={36} className="text-white opacity-30" />
                    </div>

                    {/* Conteúdo - Compacto e Elegante */}
                    <div className="p-5 sm:p-6">
                        {/* Título */}
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-900 mb-3">{raffleData.title}</h1>
                        
                        {/* Código e Compartilhamento */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 pb-4 border-b border-blue-100">
                            <div>
                                <p className="text-xs text-blue-600 font-medium mb-1">Código: <span className="text-blue-900 font-bold font-mono">{raffleCode}</span></p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCopyLink}
                                    className="flex items-center justify-center w-9 h-9 bg-blue-100 hover:bg-blue-200 rounded transition-colors text-blue-600"
                                    title="Copiar link"
                                >
                                    <Copy size={16} />
                                </button>
                                <button
                                    onClick={handleShareWhatsApp}
                                    className="flex items-center justify-center w-9 h-9 bg-green-100 hover:bg-green-200 rounded transition-colors text-green-600"
                                    title="WhatsApp"
                                >
                                    <MessageCircle size={16} />
                                </button>
                                <button
                                    onClick={handleShareFacebook}
                                    className="flex items-center justify-center w-9 h-9 bg-blue-100 hover:bg-blue-200 rounded transition-colors text-blue-600"
                                    title="Facebook"
                                >
                                    <Facebook size={16} />
                                </button>
                                <button
                                    onClick={handleShareInstagram}
                                    className="flex items-center justify-center w-9 h-9 bg-pink-100 hover:bg-pink-200 rounded transition-colors text-pink-600"
                                    title="Instagram"
                                >
                                    <Instagram size={16} />
                                </button>
                                {navigator.share && (
                                    <button
                                        onClick={() => {
                                            navigator.share({
                                                title: raffleTitle,
                                                text: `Confira essa rifa: ${raffleTitle}`,
                                                url: raffleUrl,
                                            }).catch((err) => console.error('Erro ao compartilhar', err));
                                        }}
                                        className="flex items-center justify-center w-9 h-9 bg-purple-100 hover:bg-purple-200 rounded transition-colors text-purple-600"
                                        title="Mais"
                                    >
                                        <Share2 size={16} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Grid de Informações - Compacto */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4">
                            {/* Valor por Número */}
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                                <p className="text-xs text-green-700 font-medium mb-1">Valor</p>
                                <p className="text-xl sm:text-2xl font-bold text-green-600">{raffleData.quotaValue}</p>
                            </div>

                            {/* Data do Sorteio */}
                            {raffleData.drawDate && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                    <p className="text-xs text-blue-700 font-medium mb-1">Sorteio</p>
                                    <p className="text-sm sm:text-base text-blue-900 font-semibold">
                                        {new Date(raffleData.drawDate).toLocaleDateString('pt-BR')}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Descrição */}
                        {raffleData.description && (
                            <div className="mb-4">
                                <p className="text-xs sm:text-sm text-blue-700 leading-relaxed">{raffleData.description}</p>
                            </div>
                        )}

                        {/* Formas de Pagamento */}
                        {raffleData.paymentMethods && raffleData.paymentMethods.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {raffleData.paymentMethods.map(method => (
                                    <span
                                        key={method}
                                        className="px-3 py-1.5 bg-blue-100 border border-blue-300 rounded text-blue-900 font-medium text-xs"
                                    >
                                        {method.toUpperCase()}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Coluna Esquerda - Números Selecionados (Sticky) */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow border border-blue-150 p-6 lg:sticky lg:top-20">
                            <h3 className="font-bold text-blue-900 mb-4 text-lg">Seu Carrinho</h3>
                            
                            {selectedNumbers.length > 0 ? (
                                <>
                                    <div className="mb-4">
                                        <p className="text-xs text-blue-600 font-medium mb-2">Números selecionados:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedNumbers.sort((a, b) => a - b).map(num => (
                                                <span key={num} className="px-2.5 py-1.5 bg-green-100 text-green-700 rounded font-semibold text-xs border border-green-300">
                                                    {num.toString().padStart(4, '0')}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="border-t-2 border-blue-200 pt-4">
                                        <div className="space-y-2 mb-4">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-blue-700 font-medium">Quantidade:</span>
                                                <span className="font-bold text-blue-900">{selectedNumbers.length}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-blue-700 font-medium">Total:</span>
                                                <span className="font-bold text-green-600 text-lg">
                                                    R$ {(selectedNumbers.length * parseFloat(raffleData.quotaValue.replace('R$', '').replace('.', '').replace(',', '.'))).toFixed(2).replace('.', ',')}
                                                </span>
                                            </div>
                                        </div>
                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold"
                                            onClick={finalizePurchase}
                                        >
                                            Finalizar Compra
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-blue-700 text-sm mb-2">Nenhum número selecionado</p>
                                    <p className="text-xs text-blue-500">Selecione números à direita para começar</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Coluna Direita - Grid de Números */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow border border-blue-150 p-5">
                            <h2 className="text-lg font-bold text-blue-900 mb-4">Escolha seus Números</h2>
                            
                            {/* Filtros de Cota - Compacto */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                                <p className="text-xs font-semibold text-blue-900 mb-2">Filtro:</p>
                                
                                {/* Abas de Filtro */}
                                <div className="flex flex-wrap gap-1.5 mb-2">
                                    <button
                                        onClick={() => { setCurrentFilter('todos'); setCurrentPage(1); }}
                                        className={`px-2.5 py-1.5 rounded text-xs font-medium transition-all ${
                                            currentFilter === 'todos'
                                                ? 'bg-gray-600 text-white'
                                                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        Todos ({totalQuotas})
                                    </button>
                                    <button
                                        onClick={() => { setCurrentFilter('disponiveis'); setCurrentPage(1); }}
                                        className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                                            currentFilter === 'disponiveis'
                                                ? 'bg-gray-600 text-white'
                                                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        Disponíveis ({availableCount})
                                    </button>
                                    <button
                                        onClick={() => { setCurrentFilter('reservados'); setCurrentPage(1); }}
                                        className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                                            currentFilter === 'reservados'
                                                ? 'bg-orange-500 text-white'
                                                : 'bg-white border border-orange-300 text-orange-700 hover:bg-orange-50'
                                        }`}
                                    >
                                        Reservados ({reservedNumbers.length})
                                    </button>
                                    <button
                                        onClick={() => { setCurrentFilter('comprados'); setCurrentPage(1); }}
                                        className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                                            currentFilter === 'comprados'
                                                ? 'bg-green-500 text-white'
                                                : 'bg-white border border-green-300 text-green-700 hover:bg-green-50'
                                        }`}
                                    >
                                        Comprados ({soldNumbers.length})
                                    </button>
                                    <button
                                        onClick={() => { setCurrentFilter('meus'); setCurrentPage(1); }}
                                        className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                                            currentFilter === 'meus'
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-white border border-blue-300 text-blue-700 hover:bg-blue-50'
                                        }`}
                                    >
                                        Meus Nº ({myNumbersCount})
                                    </button>
                                </div>

                                {/* Campo de Busca */}
                                <div className="relative">
                                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500" />
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => { 
                                            setSearchTerm(e.target.value.replace(/\D/g, '')); 
                                            setCurrentPage(1);
                                        }}
                                        placeholder="Buscar número (ex: 123)"
                                        className="w-full pl-9 pr-3 py-1.5 border border-blue-300 rounded text-sm focus:outline-none focus:border-blue-500"
                                        maxLength={4}
                                    />
                                </div>
                            </div>

                            {/* Botões de Ação Rápida - Compactos */}
                            <div className="grid grid-cols-3 gap-2 mb-4">
                                <button
                                    onClick={() => selectRandomNumbers(1)}
                                    className="flex items-center justify-center gap-1 px-2 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded text-md font-bold transition-all"
                                    title="Adicionar 1 número aleatório"
                                >
                                    <Shuffle size={18} />
                                    +1
                                </button>
                                <button
                                    onClick={() => selectRandomNumbers(5)}
                                    className="flex items-center justify-center gap-1 px-2 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded text-md font-bold transition-all"
                                    title="Adicionar 5 números aleatórios"
                                >
                                    <Shuffle size={18} />
                                    +5
                                </button>
                                <button
                                    onClick={() => selectRandomNumbers(10)}
                                    className="flex items-center justify-center gap-1 px-2 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded text-md font-bold transition-all"
                                    title="Adicionar 10 números aleatórios"
                                >
                                    <Shuffle size={18} />
                                    +10
                                </button>
                            </div>

                            {/* Grid de Números - Compacto */}
                            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1 mb-4">
                                {paginatedNumbers.map(num => {
                                    const isSelected = selectedNumbers.includes(num);
                                    const isSold = soldNumbers.includes(num);
                                    const isReserved = reservedNumbers.includes(num);
                                    
                                    return (
                                        <button
                                            key={num}
                                            onClick={() => !isSold && !isReserved && toggleNumber(num)}
                                            disabled={isSold || isReserved}
                                            className={`
                                                aspect-square rounded text-xs font-bold transition-all
                                                ${isSold 
                                                    ? 'bg-green-200 text-green-700 cursor-not-allowed border border-green-300' 
                                                    : isReserved
                                                    ? 'bg-orange-200 text-orange-700 cursor-not-allowed border border-orange-300'
                                                    : isSelected
                                                    ? 'bg-blue-500 text-white shadow'
                                                    : 'bg-white border border-blue-300 text-blue-900 hover:border-blue-500 hover:shadow active:scale-95'
                                                }
                                            `}
                                        >
                                            {num.toString().padStart(4, '0')}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Paginação - Compacta */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-center gap-1 flex-wrap text-xs">
                                    <button
                                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                        disabled={currentPage === 1}
                                        className="px-2 py-1 bg-blue-500 disabled:bg-gray-300 text-white rounded font-semibold text-xs transition-all"
                                    >
                                        ←
                                    </button>
                                    
                                    <div className="flex gap-0.5">
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let pageNum;
                                            if (totalPages <= 5) {
                                                pageNum = i + 1;
                                            } else if (currentPage <= 3) {
                                                pageNum = i + 1;
                                            } else if (currentPage >= totalPages - 2) {
                                                pageNum = totalPages - 4 + i;
                                            } else {
                                                pageNum = currentPage - 2 + i;
                                            }
                                            
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => setCurrentPage(pageNum)}
                                                    className={`px-1.5 py-0.5 rounded text-xs font-semibold transition-all ${
                                                        currentPage === pageNum
                                                            ? 'bg-blue-500 text-white'
                                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                    }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    
                                    <button
                                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                        disabled={currentPage === totalPages}
                                        className="px-2 py-1 bg-blue-500 disabled:bg-gray-300 text-white rounded font-semibold text-xs transition-all"
                                    >
                                        →
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
