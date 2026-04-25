// Storage utility for FlowLife - all localStorage operations

const KEYS = {
  TASKS: 'flowlife_tasks',
  HABITS: 'flowlife_habits',
  HABIT_LOGS: 'flowlife_habit_logs',
  EVENTS: 'flowlife_events',
  NOTES: 'flowlife_notes',
  LIBRARY: 'flowlife_library',
  GOALS: 'flowlife_goals',
  FINANCE: 'flowlife_finance',
  SETTINGS: 'flowlife_settings',
  TAGS: 'flowlife_tags',
  ONBOARDING: 'flowlife_onboarding',
  POMODORO: 'flowlife_pomodoro',
};

// Generic get/set with JSON parsing
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error(`Error reading ${key} from localStorage:`, e);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Error writing ${key} to localStorage:`, e);
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  },

  // Export all data as JSON
  exportAll: () => {
    const data = {};
    Object.entries(KEYS).forEach(([name, key]) => {
      data[name] = storage.get(key);
    });
    return data;
  },

  // Import data from backup
  importAll: (data) => {
    try {
      Object.entries(KEYS).forEach(([name, key]) => {
        if (data[name] !== undefined) {
          storage.set(key, data[name]);
        }
      });
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  },

  // Clear all FlowLife data
  clearAll: () => {
    Object.values(KEYS).forEach(key => localStorage.removeItem(key));
  }
};

export { KEYS };

// ID generator
export const generateId = () => `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Date helpers
export const today = () => new Date().toISOString().split('T')[0];
export const toDateStr = (date) => new Date(date).toISOString().split('T')[0];
