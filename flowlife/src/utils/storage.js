// localStorage utility with auto-save and organized keys per module
const STORAGE_PREFIX = 'flowlife_';

export const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
  },

  remove(key) {
    localStorage.removeItem(STORAGE_PREFIX + key);
  },

  exportAll() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(STORAGE_PREFIX)) {
        data[key.replace(STORAGE_PREFIX, '')] = JSON.parse(localStorage.getItem(key));
      }
    }
    return data;
  },

  importAll(data) {
    Object.entries(data).forEach(([key, value]) => {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    });
  },

  clear() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(STORAGE_PREFIX)) keys.push(key);
    }
    keys.forEach(k => localStorage.removeItem(k));
  }
};

// Generate unique IDs
export const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Motivational quotes
export const quotes = [
  { text: "O sucesso é a soma de pequenos esforços repetidos dia após dia.", author: "Robert Collier" },
  { text: "A disciplina é a ponte entre metas e realizações.", author: "Jim Rohn" },
  { text: "Não espere por oportunidades extraordinárias. Agarre ocasiões comuns e as torne grandes.", author: "Orison Swett Marden" },
  { text: "O segredo de ir adiante é começar.", author: "Mark Twain" },
  { text: "Produtividade não é sobre estar ocupado, é sobre ser eficiente.", author: "Tim Ferriss" },
  { text: "Foco é dizer não para as centenas de boas ideias que existem.", author: "Steve Jobs" },
  { text: "A melhor maneira de prever o futuro é criá-lo.", author: "Peter Drucker" },
  { text: "Cada dia é uma nova chance de mudar sua vida.", author: "Desconhecido" },
  { text: "Pequenos progressos diários levam a grandes resultados.", author: "Satya Nani" },
  { text: "Você não precisa ser perfeito para ser incrível.", author: "Desconhecido" },
  { text: "A persistência é o caminho do êxito.", author: "Charles Chaplin" },
  { text: "Acredite que você pode e já estará no meio do caminho.", author: "Theodore Roosevelt" },
  { text: "O único lugar onde o sucesso vem antes do trabalho é no dicionário.", author: "Vidal Sassoon" },
  { text: "Não conte os dias, faça os dias contarem.", author: "Muhammad Ali" },
];

export const getDailyQuote = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return quotes[dayOfYear % quotes.length];
};

// Category colors
export const categoryColors = {
  'Trabalho': '#8b5cf6',
  'Pessoal': '#06b6d4',
  'Saúde': '#10b981',
  'Estudos': '#f59e0b',
  'Lazer': '#ec4899',
};

export const priorityColors = {
  baixa: '#10b981',
  média: '#f59e0b',
  alta: '#f97316',
  urgente: '#ef4444',
};
