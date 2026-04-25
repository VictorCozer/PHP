import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, Calendar, CheckSquare, BookOpen,
  ListTodo, StickyNote, Target, DollarSign, ChevronLeft,
  ChevronRight, Zap
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'calendar', label: 'Calendário', icon: Calendar },
  { id: 'habits', label: 'Hábitos', icon: CheckSquare },
  { id: 'tasks', label: 'Tarefas', icon: ListTodo },
  { id: 'notes', label: 'Notas', icon: StickyNote },
  { id: 'library', label: 'Biblioteca', icon: BookOpen },
  { id: 'goals', label: 'Metas', icon: Target },
  { id: 'finance', label: 'Finanças', icon: DollarSign },
];

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar, currentModule, setCurrentModule, darkMode } = useApp();

  return (
    <aside className={`fixed left-0 top-0 h-full z-40 transition-smooth flex flex-col
      ${sidebarOpen ? 'w-64' : 'w-20'}
      ${darkMode ? 'bg-surface-900 border-r border-primary-900/30' : 'bg-white border-r border-gray-200'}
    `}>
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <span className={`font-bold text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Flow<span className="text-primary-500">Life</span>
            </span>
          </div>
        )}
        {!sidebarOpen && (
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = currentModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentModule(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-smooth group
                ${isActive
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                  : darkMode
                    ? 'text-gray-400 hover:text-white hover:bg-surface-800'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }
                ${!sidebarOpen ? 'justify-center' : ''}
              `}
              title={!sidebarOpen ? item.label : ''}
            >
              <Icon size={20} className={isActive ? 'text-white' : ''} />
              {sidebarOpen && (
                <span className="font-medium text-sm">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Toggle button */}
      <button
        onClick={toggleSidebar}
        className={`m-3 p-2 rounded-xl transition-smooth flex items-center justify-center
          ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}
        `}
      >
        {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
      </button>
    </aside>
  );
};

export default Sidebar;
