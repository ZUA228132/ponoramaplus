import React, { useState, useMemo } from 'react';
import type { User, Task } from './types';
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';
import ProfileScreen from './components/ProfileScreen';
import CaptureScreen from './components/CaptureScreen';
import SettingsScreen from './components/SettingsScreen';
import PayoutsScreen from './components/PayoutsScreen';
import BottomNav from './components/BottomNav';

type View = 'dashboard' | 'profile';
type Screen = View | 'capture' | 'settings' | 'payouts';


// Mock Data
const MOCK_USER: User = {
  id: 'user-1',
  name: 'Вовка Зеленський',
  email: 'vovkazelenskyi@example.com',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  balance: 125.50,
  achievements: [
    { id: 'ach-1', title: 'Перше завдання', icon: 'camera' },
    { id: 'ach-2', title: 'Дослідник', icon: 'map' },
    { id: 'ach-3', title: 'Топ-контрибутор', icon: 'trophy' },
  ]
};

const MOCK_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Відеопанорама Майдану Незалежності',
    description: 'Зніміть коротке відео (10-15 сек) головної площі.',
    previewImageUrl: 'https://images.unsplash.com/photo-1563291074-2bf867736a50?q=80&w=400',
    distance: 1.2,
    reward: 15.00,
    status: 'new',
  },
  {
    id: 'task-2',
    title: 'Графік роботи відділення банку',
    description: 'Зніміть відео з табличкою годин роботи на дверях.',
    previewImageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400',
    distance: 2.5,
    reward: 8.50,
    status: 'new',
  },
  {
    id: 'task-3',
    title: 'Стан дитячого майданчика',
    description: 'Зніміть оглядове відео (15-20 сек) стану майданчика.',
    previewImageUrl: 'https://images.unsplash.com/photo-1589992896387-aa54461b23a7?q=80&w=400',
    distance: 3.1,
    reward: 22.00,
    status: 'new',
  },
  {
    id: 'task-4',
    title: 'Рекламний банер на перехресті',
    description: 'Зніміть відео рекламного щита на розі вулиць.',
    previewImageUrl: 'https://images.unsplash.com/photo-1533750349088-243429e55a73?q=80&w=400',
    distance: 0.8,
    reward: 12.75,
    status: 'completed',
  }
];


function App() {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleLogin = (login: string, pass: string): boolean => {
    if (login === '123' && pass === '123') {
        setUser(MOCK_USER);
        return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
    setActiveView('dashboard');
    setCurrentScreen('dashboard');
  };

  const handleStartCapture = (task: Task) => {
    setSelectedTask(task);
    setCurrentScreen('capture');
  };

  const handleCaptureComplete = () => {
    if (selectedTask) {
        setTasks(prevTasks => prevTasks.map(t => t.id === selectedTask.id ? {...t, status: 'completed'} : t));
    }
    setSelectedTask(null);
    setCurrentScreen(activeView);
  };
  
  const handleBack = () => {
    setCurrentScreen(activeView);
    setSelectedTask(null);
  }

  const handleGoToSettings = () => {
      setCurrentScreen('settings');
  }

  const handleGoToPayouts = () => {
      setCurrentScreen('payouts');
  }

  const handleBackFromSettings = () => {
      setCurrentScreen('profile');
  }

  const renderContent = useMemo(() => {
    switch (currentScreen) {
        case 'dashboard':
            return <DashboardScreen user={user!} tasks={tasks} onStartCapture={handleStartCapture} />;
        case 'profile':
            return <ProfileScreen user={user!} onLogout={handleLogout} onGoToSettings={handleGoToSettings} />;
        case 'capture':
            return <CaptureScreen task={selectedTask!} onBack={handleBack} onComplete={handleCaptureComplete} />;
        case 'settings':
            return <SettingsScreen onBack={handleBackFromSettings} onGoToPayouts={handleGoToPayouts} />;
        case 'payouts':
            return <PayoutsScreen onBack={() => setCurrentScreen('settings')} />;
        default:
            return <DashboardScreen user={user!} tasks={tasks} onStartCapture={handleStartCapture} />;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentScreen, user, tasks, selectedTask]);

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="bg-slate-900 text-gray-100 min-h-screen pb-20">
      <div className="container mx-auto max-w-4xl">
        {renderContent}
      </div>
      { (currentScreen === 'dashboard' || currentScreen === 'profile') && 
        <BottomNav activeView={activeView} setView={(v) => { setActiveView(v); setCurrentScreen(v); }} />
      }
    </div>
  );
}

export default App;