export type UserRole = 'parent' | 'child';

export type ScreenType = 'welcome' | 'login' | 'profile_select' | 'app';
export type AppTab = 'home' | 'routine' | 'map' | 'settings';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  status: 'safe' | 'moving' | 'alert';
  battery: number;
  locationName: string;
  lastUpdated: string;
  schoolName: string;
  emergencyContact: string;
  coords: { lat: number; lng: number };
}

export interface RoutineTask {
  id: string;
  childId: string;
  time: string; // HH:mm format
  title: string;
  category: 'wake' | 'meal' | 'school' | 'study' | 'play' | 'sleep' | 'other';
  completed: boolean;
  completedAt?: string;
  iconName?: string;
}

export interface AppSettings {
  notificationsRoutine: boolean;
  notificationsSafety: boolean;
  geofenceAlerts: boolean;
  soundEnabled: boolean;
  autoCheckIn: boolean;
  emergencyPhone: string;
  parentName: string;
  parentEmail: string;
}

export interface SafetyAlert {
  id: string;
  childId: string;
  type: 'arrival' | 'departure' | 'sos' | 'battery' | 'routine';
  title: string;
  description: string;
  time: string;
  read: boolean;
  severity: 'low' | 'medium' | 'high';
}

export interface ToastMessage {
  id: string;
  title: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}
