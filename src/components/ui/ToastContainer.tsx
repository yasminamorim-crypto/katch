import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, Info, AlertTriangle, AlertCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[400px] px-4 pointer-events-none flex flex-col gap-2">
      {toasts.map((toast) => {
        let bg = 'bg-katch-brown text-white';
        let icon = <Info className="w-5 h-5 text-katch-gold shrink-0" />;

        if (toast.type === 'success') {
          bg = 'bg-[#15462B] text-white border border-[#2B8253]';
          icon = <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />;
        } else if (toast.type === 'warning') {
          bg = 'bg-amber-900 text-amber-50 border border-amber-600';
          icon = <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0" />;
        } else if (toast.type === 'error') {
          bg = 'bg-red-900 text-red-50 border border-red-700';
          icon = <AlertCircle className="w-5 h-5 text-red-300 shrink-0" />;
        } else {
          bg = 'bg-[#37261A] text-[#FDF8F2] border border-[#644B36]';
          icon = <Info className="w-5 h-5 text-katch-gold shrink-0" />;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-2xl shadow-xl transition-all duration-300 transform translate-y-0 text-sm font-medium ${bg}`}
          >
            <div className="flex items-center gap-2.5">
              {icon}
              <span className="leading-snug">{toast.title}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full hover:bg-white/10 active:scale-95 transition-colors"
              aria-label="Fechar notificação"
            >
              <X className="w-4 h-4 opacity-75" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
