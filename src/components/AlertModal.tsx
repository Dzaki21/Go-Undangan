import React from 'react';
import { CheckCircle2, XCircle, X } from 'lucide-react';

interface AlertModalProps {
  isOpen: boolean;
  type?: 'success' | 'error';
  title: string;
  message: string;
  buttonText?: string;
  onClose: () => void;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  type = 'success',
  title,
  message,
  buttonText = 'OK',
  onClose,
}) => {
  if (!isOpen) return null;

  const isSuccess = type === 'success';

  return (
    <div className="fixed inset-0 z-[60] bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-sm p-6 space-y-5 animate-fade-in relative text-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pt-2 space-y-2.5">
          <div
            className={`w-14 h-14 rounded-full mx-auto flex items-center justify-center shadow-inner ${
              isSuccess
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                : 'bg-rose-50 text-rose-600 border border-rose-200'
            }`}
          >
            {isSuccess ? <CheckCircle2 className="w-7 h-7" /> : <XCircle className="w-7 h-7" />}
          </div>
          <h3 className="font-serif text-xl font-bold text-stone-900">{title}</h3>
          <p className="text-xs text-stone-600 leading-relaxed px-2">{message}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className={`w-full py-2.5 px-4 text-white text-xs font-semibold rounded-xl shadow-md transition-colors cursor-pointer ${
            isSuccess
              ? 'bg-emerald-700 hover:bg-emerald-800'
              : 'bg-rose-600 hover:bg-rose-700'
          }`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};
