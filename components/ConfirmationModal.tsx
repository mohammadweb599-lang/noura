import React from 'react';
import { PricingPlan } from '../types';

interface ConfirmationModalProps {
  plan: PricingPlan;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ plan, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center animate-fade-in-up">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">تایید خرید پلن</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          شما در حال خرید پلن <span className="font-bold text-sky-500">{plan.name}</span> به مبلغ <span className="font-bold">{plan.price} {plan.priceDescription}</span> هستید.
        </p>
        <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg text-sm text-slate-600 dark:text-slate-300">
            با کلیک بر روی تایید، به درگاه پرداخت امن زرین‌پال هدایت خواهید شد.
        </div>
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={onCancel}
            className="px-8 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold rounded-lg transition-colors"
          >
            انصراف
          </button>
          <button
            onClick={onConfirm}
            className="px-8 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg transition-colors"
          >
            تایید و پرداخت
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default ConfirmationModal;
