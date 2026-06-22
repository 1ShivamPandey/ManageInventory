import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';
import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message?: string;
  children?: React.ReactNode;
  onClose?: () => void;
  autoClose?: number | boolean;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  title,
  message,
  children,
  onClose,
  autoClose,
}) => {
  React.useEffect(() => {
    if (autoClose && onClose) {
      const delay = typeof autoClose === 'number' ? autoClose : 3000;
      const timer = setTimeout(onClose, delay);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  const config = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800',
      iconColor: 'text-green-500',
    },
    error: {
      icon: XCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800',
      iconColor: 'text-red-500',
    },
    warning: {
      icon: AlertCircle,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-800',
      iconColor: 'text-yellow-500',
    },
    info: {
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-800',
      iconColor: 'text-blue-500',
    },
  };

  const cfg = config[type];
  const Icon = cfg.icon;

  return (
    <div className={`${cfg.bgColor} border ${cfg.borderColor} ${cfg.textColor} px-4 py-4 rounded-lg flex items-start gap-3`}>
      <Icon className={`${cfg.iconColor} flex-shrink-0 mt-0.5`} size={20} />
      <div className="flex-1">
        {title && <h3 className="font-semibold">{title}</h3>}
        {(message || children) && <p className="text-sm">{message || children}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`text-lg font-semibold hover:opacity-70 flex-shrink-0 ${cfg.textColor}`}
        >
          x
        </button>
      )}
    </div>
  );
};
