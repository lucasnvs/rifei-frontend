import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Eye, Search, Ticket } from 'lucide-react';
import { useRaffles } from '../context/RaffleContext';
import Button from '../components/Button';

const parseCurrency = (value: string) => {
    const numeric = value.replace(/[^0-9,.-]/g, '').replace(',', '.');
    const parsed = Number(numeric);
    return Number.isFinite(parsed) ? parsed : 0;
};

export default function PublicRafflesPage() {
    const navigate = useNavigate();
    const { raffles } = useRaffles();
    const [search, setSearch] = useState('');

    const publicRaffles = useMemo(
        () =>
            raffles
                .filter((raffle) => raffle.isPublic)
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .filter((raffle) =>
                    raffle.title.toLowerCase().includes(search.toLowerCase()) ||
                    raffle.description.toLowerCase().includes(search.toLowerCase())
                ),
        [raffles, search]
    );

    return (
        <div className="min-h-screen bg-blue-50">
            <header className="bg-white border-b-2 border-blue-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Ticket size={24} className="text-blue-500 sm:w-7 sm:h-7" />
                        <span className="text-blue-900 font-bold text-lg sm:text-xl">Hall de Rifas Públicas</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            onClick={() => navigate('/')}
                            variant="ghost"
                            size="sm"
                            leftIcon={<ArrowLeft size={18} className="sm:w-5 sm:h-5" />}
                            className="text-blue-700 hover:text-blue-900"
                        >
                            <span className="hidden sm:inline">Voltar</span>
                        </Button>
                        <Button
                            onClick={() => navigate('/app')}
                            variant="primary"
                            size="sm"
                        >
                            Criar Rifa
                        </Button>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-3 sm:px-4 py-5 sm:py-8 space-y-6">
                <div className="bg-white border-2 border-blue-200 rounded-2xl p-4 sm:p-6 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-1">Rifas disponíveis</h1>
                            <p className="text-blue-700 text-sm sm:text-base">
                                Rifas marcadas como públicas aparecem aqui e podem ser compradas por qualquer pessoa.
                            </p>
                        </div>
                        <div className="relative w-full sm:w-72">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar por nome ou prêmio"
                                className="w-full pl-9 pr-3 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                            />
                        </div>
                    </div>
                </div>

                {publicRaffles.length === 0 ? (
                    <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 sm:p-12 text-center shadow-sm">
                        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                            <Ticket className="text-blue-500" />
                        </div>
                        <h2 className="text-xl font-bold text-blue-900 mb-2">Nenhuma rifa pública ainda</h2>
                        <p className="text-blue-700 mb-6">
                            Assim que você marcar uma rifa como pública ela aparecerá aqui para toda a comunidade.
                        </p>
                        <Button
                            onClick={() => navigate('/app')}
                            variant="primary"
                            size="lg"
                        >
                            Criar primeira rifa
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        {publicRaffles.map((raffle) => {
                            const quotaPrice = parseCurrency(raffle.quotaValue);
                            const totalQuotas = Number(raffle.quotas) || 0;
                            const rafflePath = raffle.slug || raffle.id;

                            return (
                                <div
                                    key={raffle.id}
                                    className="bg-white border-2 border-blue-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all"
                                >
                                    <div className="flex items-start justify-between gap-3 mb-3">
                                        <div>
                                            <h3 className="text-lg sm:text-xl font-bold text-blue-900">{raffle.title}</h3>
                                            <p className="text-sm text-blue-700 line-clamp-2">{raffle.description}</p>
                                        </div>
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                                            Pública
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 text-sm text-blue-800 mb-4">
                                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                                            <p className="text-xs text-blue-600">Valor por número</p>
                                            <p className="font-semibold text-blue-900 text-lg">R$ {quotaPrice.toFixed(2).replace('.', ',')}</p>
                                        </div>
                                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                                            <p className="text-xs text-blue-600">Quantidade de números</p>
                                            <p className="font-semibold text-blue-900 text-lg">{totalQuotas}</p>
                                        </div>
                                    </div>

                                    {raffle.drawDate && (
                                        <div className="flex items-center gap-2 text-sm text-blue-700 mb-4">
                                            <Calendar size={16} className="text-blue-500" />
                                            <span>
                                                Sorteio em {new Date(raffle.drawDate).toLocaleDateString('pt-BR')} às {raffle.drawTime}
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {raffle.paymentMethods.map((method) => (
                                            <span
                                                key={method}
                                                className="px-3 py-1 bg-blue-100 border border-blue-200 rounded-lg text-xs font-semibold text-blue-800"
                                            >
                                                {method.toUpperCase()}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-2">
                                        <Button
                                            onClick={() => navigate(`/rifa/${rafflePath}`)}
                                            variant="primary"
                                            size="md"
                                            leftIcon={<Eye size={18} />}
                                            className="flex-1"
                                        >
                                            Ver rifa
                                        </Button>
                                        <Button
                                            onClick={() => navigate(`/rifa/${rafflePath}`)}
                                            variant="outline"
                                            size="md"
                                        >
                                            Comprar
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}
