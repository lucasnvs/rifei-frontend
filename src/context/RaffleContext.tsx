import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface Raffle {
    id: string;
    slug: string;
    title: string;
    quotas: string;
    quotaValue: string;
    drawMethod: string;
    description: string;
    drawDate: string;
    drawTime: string;
    phoneNumber: string;
    paymentMethods: string[];
    isPublic: boolean;
    createdAt: string;
    soldTickets?: number;
}

interface RaffleContextValue {
    raffles: Raffle[];
    addRaffle: (raffle: Raffle) => void;
    replaceRaffles: (raffles: Raffle[]) => void;
    getRaffleById: (id: string) => Raffle | undefined;
    getRaffleBySlug: (slug: string) => Raffle | undefined;
}

const RaffleContext = createContext<RaffleContextValue>({
    raffles: [],
    addRaffle: () => undefined,
    replaceRaffles: () => undefined,
    getRaffleById: () => undefined,
    getRaffleBySlug: () => undefined,
});

const STORAGE_KEY = 'rifei-raffles';

const loadFromStorage = (): Raffle[] => {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];
        const parsed = JSON.parse(stored) as Raffle[];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Erro ao carregar rifas do storage', error);
        return [];
    }
};

export function RaffleProvider({ children }: { children: React.ReactNode }) {
    const [raffles, setRaffles] = useState<Raffle[]>(() => loadFromStorage());

    useEffect(() => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(raffles));
    }, [raffles]);

    const addRaffle = (raffle: Raffle) => {
        setRaffles((prev) => {
            const filtered = prev.filter((item) => item.id !== raffle.id && item.slug !== raffle.slug);
            return [...filtered, raffle];
        });
    };

    const replaceRaffles = (items: Raffle[]) => {
        // Dedup by id/slug and replace entire cache
        const seen = new Set<string>();
        const normalized = items.filter((item) => {
            const key = `${item.id}|${item.slug}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
        setRaffles(normalized);
    };

    const getRaffleById = (id: string) => raffles.find((raffle) => raffle.id === id);
    const getRaffleBySlug = (slug: string) => raffles.find((raffle) => raffle.slug === slug);

    const value = useMemo(
        () => ({
            raffles,
            addRaffle,
            replaceRaffles,
            getRaffleById,
            getRaffleBySlug,
        }),
        [raffles]
    );

    return <RaffleContext.Provider value={value}>{children}</RaffleContext.Provider>;
}

export const useRaffles = () => useContext(RaffleContext);
