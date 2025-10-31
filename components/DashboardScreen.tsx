import React from 'react';
import type { User, Task } from '../types';
import { CameraIcon, MapIcon } from './icons';

interface DashboardScreenProps {
  user: User;
  tasks: Task[];
  onStartCapture: (task: Task) => void;
}

const TaskCard: React.FC<{ task: Task; onStartCapture: (task: Task) => void }> = ({ task, onStartCapture }) => (
  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden shadow-lg transform hover:scale-[1.03] transition-transform duration-300 ease-in-out shadow-fuchsia-500/10">
    <img className="w-full h-32 object-cover" src={task.previewImageUrl} alt={task.title} />
    <div className="p-4">
      <h3 className="font-bold text-lg text-white truncate">{task.title}</h3>
      <div className="flex justify-between items-center mt-2 text-sm text-gray-300">
        <span>~ {task.distance} км</span>
        <span className="font-semibold text-violet-400 text-base">${task.reward.toFixed(2)}</span>
      </div>
      <button
        onClick={() => onStartCapture(task)}
        className="mt-4 w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-violet-500/30 shadow-lg"
      >
        <CameraIcon className="w-5 h-5" />
        <span>Почати зйомку</span>
      </button>
    </div>
  </div>
);

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, tasks, onStartCapture }) => {
  const availableTasks = tasks.filter(t => t.status === 'new');

  return (
    <div className="p-4 space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-white">Вітаємо, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-400">Готові до нових пригод?</p>
      </header>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl h-48 flex items-center justify-center text-center p-4 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="z-10">
            <MapIcon className="w-12 h-12 text-violet-400 mx-auto mb-2"/>
            <h2 className="text-xl font-bold text-white">Карта завдань</h2>
            <p className="text-gray-400 mt-1">Знайдіть найближчі завдання</p>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4 text-white">Доступні завдання</h2>
        {availableTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {availableTasks.map(task => (
              <TaskCard key={task.id} task={task} onStartCapture={onStartCapture} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl">
            <p className="text-gray-400">Наразі немає доступних завдань.</p>
            <p className="text-gray-500 text-sm mt-2">Перевірте пізніше!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardScreen;