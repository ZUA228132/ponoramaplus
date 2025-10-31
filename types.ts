export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  balance: number;
  achievements: Achievement[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  previewImageUrl: string;
  distance: number;
  reward: number;
  status: 'new' | 'in_progress' | 'completed';
}

export interface Achievement {
  id: string;
  title: string;
  icon: 'camera' | 'map' | 'trophy';
}