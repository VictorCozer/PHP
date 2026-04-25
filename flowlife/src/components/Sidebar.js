import React from 'react';
import { useApp } from '../contexts/AppContext';
import {
  LayoutDashboard, Calendar, Activity, BookOpen, CheckSquare,
  FileText, Target, DollarSign, ChevronLeft, ChevronRight,
  Zap, Search, Moon, Sun, Download, Upload
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-purple-400' },
  { id: 'calendar', icon: Calendar, label: 'Calendário', color: 'text-blue-400' },
  { id: 'habits', icon: Activity, label: 'Hábitos', color: 'text-green-400' },
  { id: 'library', icon: BookOpen, label: 'Biblioteca', color: 'text-yellow-400' },
  { id: 'tasks', icon: CheckSquare, label: 'Tarefas', color: 'text-red-400' },
  { id: 'notes', icon: FileText, label: 'Notas', color: 'text-cyan-400' },
  { id: 'goals', icon: Target, label: 'Metas', color: 'text-orange-400' },
  { id: 'finance', icon: DollarSign, label: 'Finanças', color: 'text-emerald-400' },
];

const Sidebar = () => {
  const {
    currentModule, setCurrentModule,
    sidebarCollapsed, setSidebarCollapsed,
    theme, setTheme,
    setShowSearch,
    exportData, importData,
    addToast
  } = useApp();

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) importData(file);
    };
    input.click();
  };

  return (
    <aside
      className={`
        flex flex-col h-screen sticky top-0 z-30
        transition-all duration-300 ease-in-out
        ${sidebarCollapsed ? 'w-16' : 'w-56'}
        ${theme === 'dark'
          ? 'bg-gray-900 border-gray-700/50'
          : 'bg-white border-gray-200'}
        border-r
      `}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-700/30">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
          <Zap size={16} className="text-white" />
        </div>
        {!sidebarCollapsed && (
          <span className={`font-bold text-lg bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent`}>
            FlowLife
          </span>
        )}
        <button
          onClick={() => setSidebarCollapsed(c => !c)}
          className={`ml-auto p-1 rounded-lg transition-colors
            ${theme === 'dark' ? 'text-gray-400 hover:text-purple-400 hover:bg-gray-800' : 'text-gray-500 hover:text-purple-500 hover:bg-gray-100'}
          `}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Search button */}
      <div className="px-2 pt-3 pb-1">
        <button
          onClick={() => setShowSearch(true)}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all
            ${theme === 'dark'
              ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700'}
          `}
        >
          <Search size={16} className="flex-shrink-0" />
          {!sidebarCollapsed && <span>Buscar...</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ id, icon: Icon, label, color }) => {
          const isActive = currentModule === id;
          return (
            <button
              key={id}
              onClick={() => setCurrentModule(id)}
              title={sidebarCollapsed ? label : ''}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-200 group relative
                ${isActive
                  ? theme === 'dark'
                    ? 'bg-purple-900/50 text-purple-300 border border-purple-700/40'
                    : 'bg-purple-50 text-purple-700 border border-purple-200'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }
              `}
            >
              <Icon size={18} className={`flex-shrink-0 ${isActive ? 'text-purple-400' : color} transition-colors`} />
              {!sidebarCollapsed && <span className="truncate">{label}</span>}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-purple-500 rounded-r-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className={`px-2 pb-4 pt-2 border-t space-y-1 ${theme === 'dark' ? 'border-gray-700/30' : 'border-gray-200'}`}>
        <button
          onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          title={sidebarCollapsed ? 'Alternar tema' : ''}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all
            ${theme === 'dark'
              ? 'text-gray-400 hover:bg-gray-800 hover:text-yellow-400'
              : 'text-gray-600 hover:bg-gray-100 hover:text-purple-600'}
          `}
        >
          {theme === 'dark' ? <Sun size={16} className="flex-shrink-0" /> : <Moon size={16} className="flex-shrink-0" />}
          {!sidebarCollapsed && <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>}
        </button>

        <button
          onClick={exportData}
          title={sidebarCollapsed ? 'Exportar backup' : ''}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all
            ${theme === 'dark'
              ? 'text-gray-400 hover:bg-gray-800 hover:text-green-400'
              : 'text-gray-600 hover:bg-gray-100 hover:text-green-600'}
          `}
        >
          <Download size={16} className="flex-shrink-0" />
          {!sidebarCollapsed && <span>Exportar</span>}
        </button>

        <button
          onClick={handleImport}
          title={sidebarCollapsed ? 'Importar backup' : ''}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all
            ${theme === 'dark'
              ? 'text-gray-400 hover:bg-gray-800 hover:text-blue-400'
              : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'}
          `}
        >
          <Upload size={16} className="flex-shrink-0" />
          {!sidebarCollapsed && <span>Importar</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
