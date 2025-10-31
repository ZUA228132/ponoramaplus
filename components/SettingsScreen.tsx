import React, { useState } from 'react';
import { ChevronLeftIcon, BellIcon, MoonIcon, GlobeIcon, ShieldIcon, CreditCardIcon, ChevronRightIcon } from './icons';

interface SettingsScreenProps {
  onBack: () => void;
  onGoToPayouts: () => void;
}

const Toggle: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 focus:ring-offset-slate-800 ${enabled ? 'bg-violet-600' : 'bg-gray-600'}`}
    >
      <span
        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ease-in-out ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  );
};

const SettingsRow: React.FC<{ icon: React.ReactNode; label: string; children: React.ReactNode }> = ({ icon, label, children }) => (
    <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <div className="flex items-center gap-4">
            {icon}
            <span className="text-white">{label}</span>
        </div>
        {children}
    </div>
);

const SettingsLinkRow: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; }> = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-700 transition-colors">
        <div className="flex items-center gap-4">
            {icon}
            <span className="text-white">{label}</span>
        </div>
        <ChevronRightIcon className="w-5 h-5 text-gray-500"/>
    </button>
);


const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack, onGoToPayouts }) => {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [dataSaver, setDataSaver] = useState(false);

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      <header className="flex items-center relative justify-center">
        <button onClick={onBack} className="absolute left-0 p-2 rounded-full hover:bg-slate-700/50">
            <ChevronLeftIcon className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-2xl font-bold text-white">Налаштування</h1>
      </header>
      
      <div className="space-y-4">
        <h2 className="text-violet-400 font-semibold uppercase tracking-wider text-sm">Акаунт</h2>
        <div className="space-y-2">
            <SettingsLinkRow icon={<CreditCardIcon className="w-6 h-6 text-gray-400"/>} label="Методи виплат" onClick={onGoToPayouts} />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-violet-400 font-semibold uppercase tracking-wider text-sm">Загальні</h2>
        <div className="space-y-2">
            <SettingsRow icon={<BellIcon className="w-6 h-6 text-gray-400"/>} label="Push-сповіщення">
                <Toggle enabled={notifications} onChange={setNotifications} />
            </SettingsRow>
            <SettingsRow icon={<MoonIcon className="w-6 h-6 text-gray-400"/>} label="Темний режим">
                <Toggle enabled={darkMode} onChange={setDarkMode} />
            </SettingsRow>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-violet-400 font-semibold uppercase tracking-wider text-sm">Дані</h2>
         <div className="space-y-2">
            <SettingsRow icon={<GlobeIcon className="w-6 h-6 text-gray-400"/>} label="Мова">
                <span className="text-gray-400">Українська</span>
            </SettingsRow>
            <SettingsRow icon={<ShieldIcon className="w-6 h-6 text-gray-400"/>} label="Економія даних">
                <Toggle enabled={dataSaver} onChange={setDataSaver} />
            </SettingsRow>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
