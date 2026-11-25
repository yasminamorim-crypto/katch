export type UserRole = 'parent' | 'child';

export type ScreenType = 'welcome' | 'login' | 'profile_select' | 'app';
export type AppTab = 'home' | 'routine' | 'wellness' | 'settings';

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
  category: 'wake' | 'meal' | 'school' | 'study' | 'play' | 'sleep' | 'nature' | 'other';
  completed: boolean;
  completedAt?: string;
  iconName?: string;
  isNatureActivity?: boolean;
  natureActivityId?: string;
}

export interface NatureActivity {
  id: string;
  title: string;
  category: 'horta' | 'parques' | 'calma';
  duration: string; // ex: "45 min"
  disconnectLevel: string; // ex: "100% Off-line"
  karlaTip: string;
  description: string;
  icon: string;
  seedsReward: number;
  suggestedTime?: string;
  isCompleted?: boolean;
}

export interface FamilyGarden {
  goldenSeeds: number;
  natureMomentsCount: number;
  completedMissionIds: string[];
}

export interface MoodCheckin {
  id: string;
  mood: 'happy' | 'calm' | 'excited' | 'tired' | 'curious';
  label: string;
  emoji: string;
  timestamp: string;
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
