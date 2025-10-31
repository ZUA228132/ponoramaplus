import React from 'react';
import { ChevronLeftIcon, CreditCardIcon } from './icons';

interface PayoutsScreenProps {
  onBack: () => void;
}

const PayoutsScreen: React.FC<PayoutsScreenProps> = ({ onBack }) => {
  return (
    <div className="p-4 space-y-6 animate-fade-in">
      <header className="flex items-center relative justify-center">
        <button onClick={onBack} className="absolute left-0 p-2 rounded-full hover:bg-slate-700/50">
          <ChevronLeftIcon className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-2xl font-bold text-white">Методи виплат</h1>
      </header>

      <div className="space-y-4">
        <h2 className="text-violet-400 font-semibold uppercase tracking-wider text-sm">Прив'язана картка</h2>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <CreditCardIcon className="w-8 h-8 text-violet-400"/>
                <div>
                    <p className="font-semibold text-white">Visa **** 4242</p>
                    <p className="text-sm text-gray-400">Основний</p>
                </div>
            </div>
            <button className="text-sm text-red-400 hover:text-red-500">Видалити</button>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-violet-400 font-semibold uppercase tracking-wider text-sm">Додати нову картку</h2>
        <div className="space-y-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
            <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-300 mb-1">Номер картки</label>
                <input type="text" id="cardNumber" placeholder="0000 0000 0000 0000" className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"/>
            </div>
            <div className="flex gap-4">
                <div className="flex-1">
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-300 mb-1">Термін дії</label>
                    <input type="text" id="expiryDate" placeholder="ММ / РР" className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"/>
                </div>
                <div className="flex-1">
                    <label htmlFor="cvc" className="block text-sm font-medium text-gray-300 mb-1">CVC</label>
                    <input type="text" id="cvc" placeholder="123" className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"/>
                </div>
            </div>
             <button
                className="mt-2 w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-violet-500/30 shadow-lg"
            >
                Зберегти картку
            </button>
        </div>
      </div>
    </div>
  );
};

export default PayoutsScreen;
