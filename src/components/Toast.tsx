import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

const toastStyles: Record<ToastType, { bg: string; border: string; icon: JSX.Element; iconBg: string }> = {
  success: {
    bg: 'bg-green-50',
    border: 'border-green-500',
    icon: <CheckCircle size={20} className="text-green-600" />,
    iconBg: 'bg-green-100'
  },
  error: {
    bg: 'bg-red-50',
    border: 'border-red-500',
    icon: <XCircle size={20} className="text-red-600" />,
    iconBg: 'bg-red-100'
  },
  warning: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-500',
    icon: <AlertTriangle size={20} className="text-yellow-600" />,
    iconBg: 'bg-yellow-100'
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-500',
    icon: <Info size={20} className="text-blue-600" />,
    iconBg: 'bg-blue-100'
  }
};

export default function Toast({ id, type, message, duration = 5000, onClose }: ToastProps) {
  const styles = toastStyles[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  return (
    <div
      className={`${styles.bg} ${styles.border} border-l-4 rounded-lg shadow-lg p-4 flex items-start gap-3 min-w-[300px] max-w-md animate-slideInRight`}
    >
      <div className={`${styles.iconBg} rounded-full p-1 flex-shrink-0`}>
        {styles.icon}
      </div>
      <p className="text-gray-800 text-sm flex-1 leading-relaxed">{message}</p>
      <button
        onClick={() => onClose(id)}
        className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
      >
        <X size={18} />
      </button>
    </div>
  );
}
