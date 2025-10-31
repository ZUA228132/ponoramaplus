import React from 'react';
import { MapIcon, UserIcon } from './icons';

type View = 'dashboard' | 'profile';

interface BottomNavProps {
  activeView: View;
  setView: (view: View) => void;
}

const NavButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-violet-400';
  const inactiveClasses = 'text-gray-400 hover:text-gray-200';

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 relative ${isActive ? activeClasses : inactiveClasses}`}
    >
      {isActive && <div className="absolute top-0 h-1 w-12 bg-violet-400 rounded-full shadow-lg shadow-violet-400/50"></div>}
      {icon}
      <span className="text-xs mt-1 font-medium">{label}</span>
    </button>
  );
};


const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-800/80 backdrop-blur-sm border-t border-slate-700 flex justify-around items-center shadow-2xl z-40">
      <NavButton
        label="Завдання"
        icon={<MapIcon className="w-6 h-6" />}
        isActive={activeView === 'dashboard'}
        onClick={() => setView('dashboard')}
      />
      <NavButton
        label="Профіль"
        icon={<UserIcon className="w-6 h-6" />}
        isActive={activeView === 'profile'}
        onClick={() => setView('profile')}
      />
    </nav>
  );
};

export default BottomNav;