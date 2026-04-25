import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storage, KEYS, generateId, today } from '../utils/storage';

const AppContext = createContext(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

// Motivational quotes
const QUOTES = [
  { text: "A jornada de mil milhas começa com um único passo.", author: "Lao Tzu" },
  { text: "O sucesso é a soma de pequenos esforços repetidos dia após dia.", author: "Robert Collier" },
  { text: "Não conte os dias. Faça os dias contarem.", author: "Muhammad Ali" },
  { text: "O único jeito de fazer um ótimo trabalho é amar o que você faz.", author: "Steve Jobs" },
  { text: "Você não precisa ser ótimo para começar, mas precisa começar para ser ótimo.", author: "Zig Ziglar" },
  { text: "Disciplina é a ponte entre metas e realizações.", author: "Jim Rohn" },
  { text: "Acredite que você pode e você já está na metade do caminho.", author: "Theodore Roosevelt" },
  { text: "Pequenas ações consistentes criam resultados extraordinários.", author: "Anonymous" },
  { text: "O melhor momento para plantar uma árvore foi há 20 anos. O segundo melhor momento é agora.", author: "Provérbio Chinês" },
  { text: "Foque no progresso, não na perfeição.", author: "Bill Phillips" },
  { text: "Cada dia é uma nova oportunidade de melhorar.", author: "Anonymous" },
  { text: "Hábitos são o composto de melhoria pessoal.", author: "James Clear" },
  { text: "Sua única competição é a versão de você de ontem.", author: "Anonymous" },
  { text: "Grandes objetivos requerem grandes esforços.", author: "Epicuro" },
  { text: "Produtividade não é sobre fazer mais, é sobre fazer o que importa.", author: "Anonymous" },
];

export const AppProvider = ({ children }) => {
  // Theme
  const [theme, setTheme] = useState(() => storage.get(KEYS.SETTINGS, {})?.theme || 'dark');

  // Current module/page
  const [currentModule, setCurrentModule] = useState('dashboard');

  // Sidebar collapsed state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Global search
  const [globalSearch, setGlobalSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  // Onboarding
  const [onboardingStep, setOnboardingStep] = useState(() => {
    const done = storage.get(KEYS.ONBOARDING, null);
    return done === null ? 0 : -1; // -1 = done, 0+ = step
  });

  // Data states
  const [tasks, setTasksState] = useState(() => storage.get(KEYS.TASKS, []));
  const [habits, setHabitsState] = useState(() => storage.get(KEYS.HABITS, []));
  const [habitLogs, setHabitLogsState] = useState(() => storage.get(KEYS.HABIT_LOGS, {}));
  const [events, setEventsState] = useState(() => storage.get(KEYS.EVENTS, []));
  const [notes, setNotesState] = useState(() => storage.get(KEYS.NOTES, []));
  const [library, setLibraryState] = useState(() => storage.get(KEYS.LIBRARY, []));
  const [goals, setGoalsState] = useState(() => storage.get(KEYS.GOALS, []));
  const [finance, setFinanceState] = useState(() => storage.get(KEYS.FINANCE, { transactions: [], monthlyGoal: 0 }));

  // Daily quote
  const [quote] = useState(() => {
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    return QUOTES[dayOfYear % QUOTES.length];
  });

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const settings = storage.get(KEYS.SETTINGS, {});
    storage.set(KEYS.SETTINGS, { ...settings, theme });
  }, [theme]);

  // Auto-save functions
  const setTasks = useCallback((data) => {
    const val = typeof data === 'function' ? data(tasks) : data;
    setTasksState(val);
    storage.set(KEYS.TASKS, val);
  }, [tasks]);

  const setHabits = useCallback((data) => {
    const val = typeof data === 'function' ? data(habits) : data;
    setHabitsState(val);
    storage.set(KEYS.HABITS, val);
  }, [habits]);

  const setHabitLogs = useCallback((data) => {
    const val = typeof data === 'function' ? data(habitLogs) : data;
    setHabitLogsState(val);
    storage.set(KEYS.HABIT_LOGS, val);
  }, [habitLogs]);

  const setEvents = useCallback((data) => {
    const val = typeof data === 'function' ? data(events) : data;
    setEventsState(val);
    storage.set(KEYS.EVENTS, val);
  }, [events]);

  const setNotes = useCallback((data) => {
    const val = typeof data === 'function' ? data(notes) : data;
    setNotesState(val);
    storage.set(KEYS.NOTES, val);
  }, [notes]);

  const setLibrary = useCallback((data) => {
    const val = typeof data === 'function' ? data(library) : data;
    setLibraryState(val);
    storage.set(KEYS.LIBRARY, val);
  }, [library]);

  const setGoals = useCallback((data) => {
    const val = typeof data === 'function' ? data(goals) : data;
    setGoalsState(val);
    storage.set(KEYS.GOALS, val);
  }, [goals]);

  const setFinance = useCallback((data) => {
    const val = typeof data === 'function' ? data(finance) : data;
    setFinanceState(val);
    storage.set(KEYS.FINANCE, val);
  }, [finance]);

  // Toast system
  const addToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = generateId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Backup / Restore
  const exportData = useCallback(() => {
    const data = storage.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowlife_backup_${today()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Backup exportado com sucesso!', 'success');
  }, [addToast]);

  const importData = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          storage.importAll(data);
          // Reload all states
          if (data.TASKS) setTasksState(data.TASKS);
          if (data.HABITS) setHabitsState(data.HABITS);
          if (data.HABIT_LOGS) setHabitLogsState(data.HABIT_LOGS);
          if (data.EVENTS) setEventsState(data.EVENTS);
          if (data.NOTES) setNotesState(data.NOTES);
          if (data.LIBRARY) setLibraryState(data.LIBRARY);
          if (data.GOALS) setGoalsState(data.GOALS);
          if (data.FINANCE) setFinanceState(data.FINANCE);
          addToast('Backup importado com sucesso!', 'success');
          resolve(true);
        } catch (err) {
          addToast('Erro ao importar backup', 'error');
          reject(err);
        }
      };
      reader.readAsText(file);
    });
  }, [addToast]);

  // Finish onboarding
  const completeOnboarding = useCallback(() => {
    storage.set(KEYS.ONBOARDING, { completed: true, date: today() });
    setOnboardingStep(-1);
  }, []);

  // Compute today's streak (consecutive days with at least one task done or habit completed)
  const computeStreak = useCallback(() => {
    const logs = habitLogs;
    let streak = 0;
    const date = new Date();
    while (true) {
      const dateStr = date.toISOString().split('T')[0];
      const dayLogs = logs[dateStr];
      if (dayLogs && Object.values(dayLogs).some(v => v)) {
        streak++;
        date.setDate(date.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [habitLogs]);

  // Global search results
  const getSearchResults = useCallback((query) => {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    const results = [];

    tasks.forEach(t => {
      if (t.title.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q)) {
        results.push({ type: 'task', icon: '✅', label: t.title, module: 'tasks', item: t });
      }
    });

    notes.forEach(n => {
      if (n.title.toLowerCase().includes(q) || (n.content || '').toLowerCase().includes(q)) {
        results.push({ type: 'note', icon: '📝', label: n.title, module: 'notes', item: n });
      }
    });

    library.forEach(b => {
      if (b.title.toLowerCase().includes(q) || (b.author || '').toLowerCase().includes(q)) {
        results.push({ type: 'library', icon: '📚', label: b.title, module: 'library', item: b });
      }
    });

    events.forEach(ev => {
      if (ev.title.toLowerCase().includes(q)) {
        results.push({ type: 'event', icon: '📅', label: ev.title, module: 'calendar', item: ev });
      }
    });

    return results.slice(0, 10);
  }, [tasks, notes, library, events]);

  const value = {
    // Theme
    theme, setTheme,

    // Navigation
    currentModule, setCurrentModule,
    sidebarCollapsed, setSidebarCollapsed,

    // Search
    globalSearch, setGlobalSearch,
    showSearch, setShowSearch,
    getSearchResults,

    // Onboarding
    onboardingStep, setOnboardingStep, completeOnboarding,

    // Data
    tasks, setTasks,
    habits, setHabits,
    habitLogs, setHabitLogs,
    events, setEvents,
    notes, setNotes,
    library, setLibrary,
    goals, setGoals,
    finance, setFinance,

    // Utils
    generateId,
    quote,
    computeStreak,

    // Toasts
    toasts, addToast, removeToast,

    // Backup
    exportData, importData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
