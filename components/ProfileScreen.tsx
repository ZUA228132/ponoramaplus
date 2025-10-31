import React from 'react';
import type { User } from '../types';
import { CogIcon, LogoutIcon, CameraIcon, MapIcon, TrophyIcon } from './icons';

interface ProfileScreenProps {
  user: User;
  onLogout: () => void;
  onGoToSettings: () => void;
}

const AchievementIcon: React.FC<{icon: 'camera' | 'map' | 'trophy'}> = ({ icon }) => {
    const iconMap = {
        camera: <CameraIcon className="w-6 h-6 text-violet-400" />,
        map: <MapIcon className="w-6 h-6 text-violet-400" />,
        trophy: <TrophyIcon className="w-6 h-6 text-violet-400" />,
    }
    return <div className="p-3 bg-slate-700/50 rounded-full">{iconMap[icon]}</div>
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onLogout, onGoToSettings }) => {
  return (
    <div className="p-4 space-y-8 animate-fade-in">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Профіль</h1>
        <button onClick={onGoToSettings} className="p-2 rounded-full hover:bg-slate-700/50">
            <CogIcon className="w-6 h-6 text-gray-300"/>
        </button>
      </header>

      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
            <img className="w-32 h-32 rounded-full object-cover border-4 border-violet-500 shadow-lg" src={user.avatarUrl} alt={user.name} />
        </div>
        <h2 className="text-2xl font-bold text-white">{user.name}</h2>
        <p className="text-gray-400">{user.email}</p>
      </div>

      <div className="bg-gradient-to-br from-violet-800/50 to-fuchsia-800/50 backdrop-blur-sm border border-violet-700 rounded-2xl p-6 text-center shadow-lg shadow-violet-500/20">
        <p className="text-gray-300 text-sm uppercase tracking-wider">Баланс</p>
        <p className="text-4xl font-bold text-white mt-2">${user.balance.toFixed(2)}</p>
        <button className="mt-4 w-full max-w-xs mx-auto bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300">
            Вивести кошти
        </button>
      </div>
      
      <div>
        <h3 className="text-2xl font-semibold mb-4 text-white">Досягнення</h3>
        <div className="space-y-3">
            {user.achievements.map(ach => (
                <div key={ach.id} className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl">
                    <AchievementIcon icon={ach.icon} />
                    <span className="font-semibold text-white">{ach.title}</span>
                </div>
            ))}
        </div>
      </div>

      <div className="pt-4">
        <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-red-400 font-semibold transition-colors"
        >
            <LogoutIcon className="w-5 h-5"/>
            <span>Вийти</span>
        </button>
      </div>

    </div>
  );
};

export default ProfileScreen;