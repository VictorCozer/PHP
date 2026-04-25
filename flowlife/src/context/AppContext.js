import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storage } from '../utils/storage';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => storage.get('darkMode', true));
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentModule, setCurrentModule] = useState('dashboard');
  const [showOnboarding, setShowOnboarding] = useState(() => storage.get('onboarding_done') !== true);
  const [searchOpen, setSearchOpen] = useState(false);

  // Module data states
  const [tasks, setTasks] = useState(() => storage.get('tasks', []));
  const [events, setEvents] = useState(() => storage.get('events', []));
  const [habits, setHabits] = useState(() => storage.get('habits', []));
  const [habitLogs, setHabitLogs] = useState(() => storage.get('habitLogs', {}));
  const [library, setLibrary] = useState(() => storage.get('library', []));
  const [notes, setNotes] = useState(() => storage.get('notes', []));
  const [goals, setGoals] = useState(() => storage.get('goals', []));
  const [finances, setFinances] = useState(() => storage.get('finances', []));
  const [tags, setTags] = useState(() => storage.get('tags', ['trabalho', 'pessoal', 'importante', 'estudo', 'saúde', 'projeto']));

  // Auto-save effects
  useEffect(() => { storage.set('darkMode', darkMode); }, [darkMode]);
  useEffect(() => { storage.set('tasks', tasks); }, [tasks]);
  useEffect(() => { storage.set('events', events); }, [events]);
  useEffect(() => { storage.set('habits', habits); }, [habits]);
  useEffect(() => { storage.set('habitLogs', habitLogs); }, [habitLogs]);
  useEffect(() => { storage.set('library', library); }, [library]);
  useEffect(() => { storage.set('notes', notes); }, [notes]);
  useEffect(() => { storage.set('goals', goals); }, [goals]);
  useEffect(() => { storage.set('finances', finances); }, [finances]);
  useEffect(() => { storage.set('tags', tags); }, [tags]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const completeOnboarding = () => {
    setShowOnboarding(false);
    storage.set('onboarding_done', true);
  };

  const exportData = useCallback(() => {
    const data = storage.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowlife-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const importData = useCallback((jsonData) => {
    try {
      const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      storage.importAll(data);
      // Reload states
      setTasks(storage.get('tasks', []));
      setEvents(storage.get('events', []));
      setHabits(storage.get('habits', []));
      setHabitLogs(storage.get('habitLogs', {}));
      setLibrary(storage.get('library', []));
      setNotes(storage.get('notes', []));
      setGoals(storage.get('goals', []));
      setFinances(storage.get('finances', []));
      setTags(storage.get('tags', []));
      return true;
    } catch {
      return false;
    }
  }, []);

  const value = {
    darkMode, toggleDarkMode,
    sidebarOpen, setSidebarOpen, toggleSidebar,
    currentModule, setCurrentModule,
    showOnboarding, completeOnboarding,
    searchOpen, setSearchOpen,
    tasks, setTasks,
    events, setEvents,
    habits, setHabits,
    habitLogs, setHabitLogs,
    library, setLibrary,
    notes, setNotes,
    goals, setGoals,
    finances, setFinances,
    tags, setTags,
    exportData, importData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
