import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ServerStatusContextType {
    isOnline: boolean;
    isChecking: boolean;
    lastChecked: Date | null;
    markAsOffline: () => void;
    markAsOnline: () => void;
    checkServerStatus: () => Promise<void>;
}

const ServerStatusContext = createContext<ServerStatusContextType | undefined>(undefined);

export const useServerStatus = () => {
    const context = useContext(ServerStatusContext);
    if (!context) {
        throw new Error('useServerStatus must be used within a ServerStatusProvider');
    }
    return context;
};

interface ServerStatusProviderProps {
    children: ReactNode;
}

const API_URL = '/api/v1';
const TIMEOUT_MS = 5000;

export const ServerStatusProvider: React.FC<ServerStatusProviderProps> = ({ children }) => {
    const [isOnline, setIsOnline] = useState(true);
    const [isChecking, setIsChecking] = useState(false);
    const [lastChecked, setLastChecked] = useState<Date | null>(null);

    const markAsOffline = () => {
        setIsOnline(false);
        setLastChecked(new Date());
    };

    const markAsOnline = () => {
        setIsOnline(true);
        setLastChecked(new Date());
    };

    const checkServerStatus = async () => {
        setIsChecking(true);
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

            const response = await fetch(`${API_URL}/health`, {
                method: 'GET',
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            if (response.ok) {
                setIsOnline(true);
            } else {
                setIsOnline(false);
            }
        } catch (error) {
            setIsOnline(false);
        } finally {
            setLastChecked(new Date());
            setIsChecking(false);
        }
    };

    const value: ServerStatusContextType = {
        isOnline,
        isChecking,
        lastChecked,
        markAsOffline,
        markAsOnline,
        checkServerStatus,
    };

    return (
        <ServerStatusContext.Provider value={value}>
            {children}
        </ServerStatusContext.Provider>
    );
};
