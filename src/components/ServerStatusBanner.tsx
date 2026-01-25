import { AlertCircle, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useServerStatus } from '../context/ServerStatusContext';
import Button from './Button';

export default function ServerStatusBanner() {
    const { isOnline, isChecking, lastChecked, checkServerStatus } = useServerStatus();

    if (isOnline) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[200] bg-orange-400 text-white px-4 py-8 shadow-lg h-auto">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <WifiOff size={20} className="flex-shrink-0" />
                    <div>
                        <p className="font-semibold text-sm">Servidor fora do ar</p>
                        <p className="text-xs opacity-90">
                            Não foi possível conectar ao servidor. Verifique sua conexão ou tente novamente.
                        </p>
                    </div>
                </div>
                <Button
                    onClick={checkServerStatus}
                    disabled={isChecking}
                    variant="ghost"
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-0 flex-shrink-0"
                >
                    <RefreshCw size={16} className={isChecking ? 'animate-spin' : ''} />
                    <span className="hidden sm:inline ml-2">
                        {isChecking ? 'Verificando...' : 'Tentar novamente'}
                    </span>
                </Button>
            </div>
        </div>
    );
}
