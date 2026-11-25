import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type {
  User,
  UserRole,
  ScreenType,
  AppTab,
  ChildProfile,
  RoutineTask,
  NatureActivity,
  FamilyGarden,
  AppSettings,
  SafetyAlert,
  ToastMessage,
} from '../types';

interface AppContextType {
  user: User | null;
  role: UserRole;
  currentScreen: ScreenType;
  activeTab: AppTab;
  childrenProfiles: ChildProfile[];
  activeChild: ChildProfile | undefined;
  activeChildId: string;
  routineTasks: RoutineTask[];
  filteredTasks: RoutineTask[];
  nextTask: RoutineTask | undefined;
  completedTasksCount: number;
  totalTasksCount: number;
  progressPercentage: number;
  natureActivities: NatureActivity[];
  familyGarden: FamilyGarden;
  settings: AppSettings;
  alerts: SafetyAlert[];
  unreadAlertsCount: number;
  isKarlaHelpOpen: boolean;
  isMapModalOpen: boolean;
  toasts: ToastMessage[];

  // Actions
  login: (email: string, name?: string) => void;
  logout: () => void;
  setScreen: (screen: ScreenType) => void;
  setActiveTab: (tab: AppTab) => void;
  selectRole: (role: UserRole) => void;
  setActiveChildId: (id: string) => void;
  toggleTask: (taskId: string) => void;
  addTask: (task: Omit<RoutineTask, 'id'>) => void;
  deleteTask: (taskId: string) => void;
  acceptNatureMission: (activity: NatureActivity, scheduledTime?: string) => void;
  completeNatureMission: (activityId: string) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  addChildProfile: (child: Omit<ChildProfile, 'id'>) => void;
  updateChildProfile: (id: string, updates: Partial<ChildProfile>) => void;
  markAlertsAsRead: () => void;
  simulateQuickAlert: () => void;
  setIsKarlaHelpOpen: (open: boolean) => void;
  setIsMapModalOpen: (open: boolean) => void;
  showToast: (title: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  resetAllDemoData: () => void;
}

const DEFAULT_USER: User = {
  id: 'usr-1',
  name: 'Mariana Silva',
  email: 'mariana.silva@katch.app',
  phone: '(11) 98765-4321',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
};

const INITIAL_CHILDREN: ChildProfile[] = [
  {
    id: 'child-1',
    name: 'Leo Silva',
    age: 8,
    avatar: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&w=200&q=80',
    status: 'safe',
    battery: 88,
    locationName: 'Casa (Zona Segura)',
    lastUpdated: 'Agora mesmo',
    schoolName: 'Escola Aquarela',
    emergencyContact: '(11) 98765-4321',
    coords: { lat: -23.55052, lng: -46.633308 },
  },
  {
    id: 'child-2',
    name: 'Sofia Silva',
    age: 11,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    status: 'safe',
    battery: 94,
    locationName: 'Casa (Zona Segura)',
    lastUpdated: 'Há 5 min',
    schoolName: 'Colégio Horizonte',
    emergencyContact: '(11) 98765-4321',
    coords: { lat: -23.5535, lng: -46.638 },
  },
];

const INITIAL_ROUTINE: RoutineTask[] = [
  {
    id: 'task-1',
    childId: 'child-1',
    time: '07:00',
    title: 'Acordar e se arrumar',
    category: 'wake',
    completed: true,
    completedAt: '07:08',
  },
  {
    id: 'task-2',
    childId: 'child-1',
    time: '07:30',
    title: 'Café da manhã nutritivo',
    category: 'meal',
    completed: true,
    completedAt: '07:35',
  },
  {
    id: 'task-3',
    childId: 'child-1',
    time: '08:00',
    title: 'Ir para a escola',
    category: 'school',
    completed: true,
    completedAt: '07:58',
  },
  {
    id: 'task-4',
    childId: 'child-1',
    time: '14:00',
    title: 'Fazer a lição de casa',
    category: 'study',
    completed: false,
  },
  {
    id: 'task-5',
    childId: 'child-1',
    time: '16:30',
    title: 'Missão Bem Viver: Regar as plantas',
    category: 'nature',
    completed: false,
    isNatureActivity: true,
  },
  {
    id: 'task-6',
    childId: 'child-1',
    time: '18:00',
    title: 'Brincar e descansar',
    category: 'play',
    completed: false,
  },
];

const INITIAL_NATURE_ACTIVITIES: NatureActivity[] = [
  {
    id: 'nat-1',
    title: 'Plantar temperos no vasinho',
    category: 'horta',
    duration: '30 min',
    disconnectLevel: '100% Off-line',
    karlaTip: 'Mexer na terra reduz o estresse infantil e desenvolve o respeito pela comida de verdade! 🌿',
    description: 'Escolha vasinhos, coloque terra adubada e plante sementes de manjericão, alecrim ou hortelã com as crianças.',
    icon: '🌱',
    seedsReward: 3,
    suggestedTime: '15:30',
  },
  {
    id: 'nat-2',
    title: 'Regar plantas e observar insetos',
    category: 'horta',
    duration: '20 min',
    disconnectLevel: '100% Off-line',
    karlaTip: 'Observe as joaninhas e formiguinhas em silêncio. A natureza tem seu próprio ritmo! 🐞',
    description: 'Encha um regador leve e acompanhe a criança na rega cuidadosa das plantinhas do quintal ou da varanda.',
    icon: '💧',
    seedsReward: 2,
    suggestedTime: '16:30',
  },
  {
    id: 'nat-3',
    title: 'Piquenique sem telas no parque',
    category: 'parques',
    duration: '60 min',
    disconnectLevel: '100% Off-line',
    karlaTip: 'Deixe todos os smartphones na bolsa em modo silencioso. O melhor Wi-Fi é o abraço da família! 🧺',
    description: 'Prepare frutas fatiadas, suco e uma toalha xadrez para um lanche relaxante na grama do parque mais próximo.',
    icon: '🧺',
    seedsReward: 5,
    suggestedTime: '16:00',
  },
  {
    id: 'nat-4',
    title: 'Caça ao tesouro de folhas e pedras',
    category: 'parques',
    duration: '40 min',
    disconnectLevel: '100% Off-line',
    karlaTip: 'Encontre 5 folhas com formatos diferentes e 3 pedrinhas lisas. Karla adora coleções naturais! 🍂',
    description: 'Uma caminhada exploratória onde as crianças descobrem as diferentes texturas, cores e formas do chão do bosque.',
    icon: '🍂',
    seedsReward: 4,
    suggestedTime: '15:00',
  },
  {
    id: 'nat-5',
    title: 'Observar o pôr do sol em família',
    category: 'calma',
    duration: '25 min',
    disconnectLevel: '100% Off-line',
    karlaTip: 'O céu pinta uma tela diferente a cada final de tarde. Respirem fundo juntos e agradeçam pelo dia! 🌅',
    description: 'Sente-se com as crianças na varanda ou praça para apreciar a mudança de cores do céu antes da noite.',
    icon: '🌅',
    seedsReward: 3,
    suggestedTime: '17:45',
  },
  {
    id: 'nat-6',
    title: 'Desenhar elementos da natureza',
    category: 'calma',
    duration: '35 min',
    disconnectLevel: '100% Off-line',
    karlaTip: 'Use lápis de cor para retratar uma flor, uma árvore ou a própria Karla na natureza! 🎨',
    description: 'Leve prancheta e papéis para desenhar ao ar livre inspirando-se nas plantas e animais ao redor.',
    icon: '🎨',
    seedsReward: 3,
    suggestedTime: '14:30',
  },
];

const INITIAL_GARDEN: FamilyGarden = {
  goldenSeeds: 16,
  natureMomentsCount: 6,
  completedMissionIds: ['nat-2'],
};

const INITIAL_SETTINGS: AppSettings = {
  notificationsRoutine: true,
  notificationsSafety: true,
  geofenceAlerts: true,
  soundEnabled: true,
  autoCheckIn: true,
  emergencyPhone: '(11) 98765-4321',
  parentName: 'Mariana Silva',
  parentEmail: 'mariana.silva@katch.app',
};

const INITIAL_ALERTS: SafetyAlert[] = [
  {
    id: 'alt-1',
    childId: 'child-1',
    type: 'arrival',
    title: 'Chegada em Casa',
    description: 'Leo realizou check-in seguro em Casa às 12:45.',
    time: '12:45',
    read: true,
    severity: 'low',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('katch_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem('katch_role');
    return (saved as UserRole) || 'parent';
  });

  const [currentScreen, setCurrentScreen] = useState<ScreenType>(() => {
    const saved = localStorage.getItem('katch_screen');
    return (saved as ScreenType) || 'app';
  });

  const [activeTab, setActiveTabState] = useState<AppTab>(() => {
    const saved = localStorage.getItem('katch_tab');
    return (saved as AppTab) || 'home';
  });

  const [childrenProfiles, setChildrenProfiles] = useState<ChildProfile[]>(() => {
    const saved = localStorage.getItem('katch_children');
    return saved ? JSON.parse(saved) : INITIAL_CHILDREN;
  });

  const [activeChildId, setActiveChildIdState] = useState<string>(() => {
    const saved = localStorage.getItem('katch_active_child');
    return saved || 'child-1';
  });

  const [routineTasks, setRoutineTasks] = useState<RoutineTask[]>(() => {
    const saved = localStorage.getItem('katch_tasks');
    return saved ? JSON.parse(saved) : INITIAL_ROUTINE;
  });

  const [natureActivities] = useState<NatureActivity[]>(INITIAL_NATURE_ACTIVITIES);

  const [familyGarden, setFamilyGarden] = useState<FamilyGarden>(() => {
    const saved = localStorage.getItem('katch_garden');
    return saved ? JSON.parse(saved) : INITIAL_GARDEN;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('katch_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [alerts, setAlerts] = useState<SafetyAlert[]>(() => {
    const saved = localStorage.getItem('katch_alerts');
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [isKarlaHelpOpen, setIsKarlaHelpOpen] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // LocalStorage Persistence
  useEffect(() => {
    if (user) localStorage.setItem('katch_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('katch_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('katch_screen', currentScreen);
  }, [currentScreen]);

  useEffect(() => {
    localStorage.setItem('katch_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('katch_children', JSON.stringify(childrenProfiles));
  }, [childrenProfiles]);

  useEffect(() => {
    localStorage.setItem('katch_active_child', activeChildId);
  }, [activeChildId]);

  useEffect(() => {
    localStorage.setItem('katch_tasks', JSON.stringify(routineTasks));
  }, [routineTasks]);

  useEffect(() => {
    localStorage.setItem('katch_garden', JSON.stringify(familyGarden));
  }, [familyGarden]);

  useEffect(() => {
    localStorage.setItem('katch_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('katch_alerts', JSON.stringify(alerts));
  }, [alerts]);

  // Derived properties
  const activeChild = childrenProfiles.find((c) => c.id === activeChildId) || childrenProfiles[0];

  const filteredTasks = routineTasks
    .filter((t) => !t.childId || t.childId === activeChildId)
    .sort((a, b) => a.time.localeCompare(b.time));

  // The first uncompleted task is the "Próxima atividade"
  const nextTask = filteredTasks.find((t) => !t.completed);

  const completedTasksCount = filteredTasks.filter((t) => t.completed).length;
  const totalTasksCount = filteredTasks.length;
  const progressPercentage =
    totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  // Toast System
  const showToast = (title: string, type: ToastMessage['type'] = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, title, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth
  const login = (email: string, name?: string) => {
    const newUser: User = {
      id: 'usr-1',
      name: name || (email.split('@')[0] ? email.split('@')[0].replace('.', ' ') : 'Mariana Silva'),
      email: email || 'responsavel@katch.app',
      phone: settings.emergencyPhone || '(11) 98765-4321',
      avatar: DEFAULT_USER.avatar,
    };
    setUser(newUser);
    setCurrentScreen('profile_select');
    showToast(`Bem-vindo(a), ${newUser.name}!`, 'info');
  };

  const logout = () => {
    setUser(null);
    setCurrentScreen('welcome');
    setActiveTabState('home');
    showToast('Você saiu do Katch. Até logo!', 'info');
  };

  const selectRole = (newRole: UserRole) => {
    setRoleState(newRole);
    if (newRole === 'child') {
      setActiveTabState('routine');
      setCurrentScreen('app');
      showToast('Modo Criança ativado! Vamos cumprir a rotina!', 'success');
    } else {
      setActiveTabState('home');
      setCurrentScreen('app');
      showToast('Painel do Responsável ativado.', 'info');
    }
  };

  // Task Routine actions
  const toggleTask = (taskId: string) => {
    setRoutineTasks((prev) => {
      const updated = prev.map((task) => {
        if (task.id === taskId) {
          const newStatus = !task.completed;
          return {
            ...task,
            completed: newStatus,
            completedAt: newStatus
              ? new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
              : undefined,
          };
        }
        return task;
      });

      // Check if all tasks are now completed
      const childTasks = updated.filter((t) => !t.childId || t.childId === activeChildId);
      const allDone = childTasks.length > 0 && childTasks.every((t) => t.completed);

      if (allDone) {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F5B82E', '#1B5E3A', '#4A3525', '#FEF4D6'],
        });
        showToast('Parabéns! Todas as tarefas da rotina foram concluídas!', 'success');
      }

      return updated;
    });
  };

  const addTask = (newTaskData: Omit<RoutineTask, 'id'>) => {
    const newTask: RoutineTask = {
      ...newTaskData,
      id: 'task-' + Date.now(),
      childId: newTaskData.childId || activeChildId,
    };

    setRoutineTasks((prev) => [...prev, newTask]);
    showToast(`Atividade "${newTask.title}" adicionada!`, 'success');
  };

  const deleteTask = (taskId: string) => {
    setRoutineTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast('Atividade removida.', 'info');
  };

  // Bem Viver / Nature actions
  const acceptNatureMission = (activity: NatureActivity, scheduledTime = '16:00') => {
    // 1. Add to routine
    const taskTitle = `🌿 ${activity.title}`;
    const newTask: RoutineTask = {
      id: 'nat-task-' + Date.now(),
      childId: activeChildId,
      time: scheduledTime || activity.suggestedTime || '16:00',
      title: taskTitle,
      category: 'nature',
      completed: false,
      isNatureActivity: true,
      natureActivityId: activity.id,
    };

    setRoutineTasks((prev) => [...prev, newTask]);

    // 2. Award seed
    setFamilyGarden((prev) => ({
      ...prev,
      goldenSeeds: prev.goldenSeeds + 1,
    }));

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#2FB26E', '#F5B82E'],
    });

    showToast(`Missão "${activity.title}" agendada na rotina! (+1 Semente) 🌱`, 'success');
  };

  const completeNatureMission = (activityId: string) => {
    const activity = natureActivities.find((a) => a.id === activityId);
    if (!activity) return;

    setFamilyGarden((prev) => {
      if (prev.completedMissionIds.includes(activityId)) return prev;
      return {
        ...prev,
        goldenSeeds: prev.goldenSeeds + activity.seedsReward,
        natureMomentsCount: prev.natureMomentsCount + 1,
        completedMissionIds: [...prev.completedMissionIds, activityId],
      };
    });

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#1B5E3A', '#F5B82E', '#2FB26E'],
    });

    showToast(`Missão da natureza concluída! +${activity.seedsReward} Folhas Douradas no Jardim! 🌻`, 'success');
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    showToast('Preferências salvas com sucesso! 💛', 'success');
  };

  const addChildProfile = (newChild: Omit<ChildProfile, 'id'>) => {
    const id = 'child-' + Date.now();
    const created: ChildProfile = { ...newChild, id };
    setChildrenProfiles((prev) => [...prev, created]);
    setActiveChildIdState(id);
    showToast(`Perfil de ${created.name} adicionado!`, 'success');
  };

  const updateChildProfile = (id: string, updates: Partial<ChildProfile>) => {
    setChildrenProfiles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    showToast('Perfil atualizado!', 'success');
  };

  const markAlertsAsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const simulateQuickAlert = () => {
    const newAlert: SafetyAlert = {
      id: 'alt-' + Date.now(),
      childId: activeChildId,
      type: 'arrival',
      title: 'Check-in de Segurança',
      description: `${activeChild?.name || 'A criança'} confirmou presença com segurança!`,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      read: false,
      severity: 'low',
    };
    setAlerts((prev) => [newAlert, ...prev]);
    showToast(`🔔 Alerta: ${newAlert.title}`, 'info');
  };

  const resetAllDemoData = () => {
    setRoutineTasks(INITIAL_ROUTINE);
    setChildrenProfiles(INITIAL_CHILDREN);
    setSettings(INITIAL_SETTINGS);
    setAlerts(INITIAL_ALERTS);
    setFamilyGarden(INITIAL_GARDEN);
    showToast('Dados de demonstração restaurados.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        role,
        currentScreen,
        activeTab,
        childrenProfiles,
        activeChild,
        activeChildId,
        routineTasks,
        filteredTasks,
        nextTask,
        completedTasksCount,
        totalTasksCount,
        progressPercentage,
        natureActivities,
        familyGarden,
        settings,
        alerts,
        unreadAlertsCount,
        isKarlaHelpOpen,
        isMapModalOpen,
        toasts,

        login,
        logout,
        setScreen: setCurrentScreen,
        setActiveTab: setActiveTabState,
        selectRole,
        setActiveChildId: setActiveChildIdState,
        toggleTask,
        addTask,
        deleteTask,
        acceptNatureMission,
        completeNatureMission,
        updateSettings,
        addChildProfile,
        updateChildProfile,
        markAlertsAsRead,
        simulateQuickAlert,
        setIsKarlaHelpOpen,
        setIsMapModalOpen,
        showToast,
        removeToast,
        resetAllDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
