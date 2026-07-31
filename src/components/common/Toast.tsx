import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium transition-all duration-300 animate-slide-up ${
              isSuccess
                ? 'bg-emerald-950/90 text-emerald-200 border-emerald-500/30'
                : isError
                ? 'bg-rose-950/90 text-rose-200 border-rose-500/30'
                : isWarning
                ? 'bg-amber-950/90 text-amber-200 border-amber-500/30'
                : 'bg-slate-900/95 text-slate-100 border-slate-700/50'
            }`}
          >
            {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
            {isError && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
            {isWarning && <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />}
            {!isSuccess && !isError && !isWarning && <Info className="w-5 h-5 text-sky-400 shrink-0" />}

            <span className="flex-1">{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
};
