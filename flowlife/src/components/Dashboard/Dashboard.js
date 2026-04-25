import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getDailyQuote } from '../../utils/storage';
import {
  CheckSquare, ListTodo, Calendar, BookOpen, Target,
  DollarSign, Flame, TrendingUp, StickyNote, Zap
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, subDays, isToday, parseISO, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Dashboard = () => {
  const { darkMode, setCurrentModule, tasks, events, habits, habitLogs, library, goals, finances, notes } = useApp();
  const quote = getDailyQuote();
  const today = format(new Date(), 'yyyy-MM-dd');

  // Stats
  const pendingTasks = tasks.filter(t => t.status !== 'done').length;
  const todayEvents = events.filter(e => e.date === today).length;
  const todayHabits = habits.filter(h => {
    if (h.frequency === 'daily') return true;
    if (h.frequency === 'weekly') return true;
    if (h.frequency === 'specific' && h.days?.includes(new Date().getDay())) return true;
    return false;
  });
  const completedTodayHabits = todayHabits.filter(h => habitLogs[today]?.[h.id]).length;

  // Streak calculation
  const streak = useMemo(() => {
    let count = 0;
    for (let i = 0; i < 365; i++) {
      const d = format(subDays(new Date(), i), 'yyyy-MM-dd');
      const dayLogs = habitLogs[d];
      if (dayLogs && Object.values(dayLogs).some(v => v)) {
        count++;
      } else if (i > 0) break;
    }
    return count;
  }, [habitLogs]);

  // Weekly productivity chart
  const weeklyData = useMemo(() => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = subDays(new Date(), i);
      const dateStr = format(d, 'yyyy-MM-dd');
      const dayLogs = habitLogs[dateStr] || {};
      const habitsCompleted = Object.values(dayLogs).filter(v => v).length;
      const tasksCompleted = tasks.filter(t => t.completedAt && format(parseISO(t.completedAt), 'yyyy-MM-dd') === dateStr).length;
      data.push({
        day: format(d, 'EEE', { locale: ptBR }),
        hábitos: habitsCompleted,
        tarefas: tasksCompleted,
      });
    }
    return data;
  }, [habitLogs, tasks]);

  const quickCards = [
    { id: 'tasks', label: 'Tarefas', icon: ListTodo, value: pendingTasks, sub: 'pendentes', color: 'from-primary-500 to-primary-700' },
    { id: 'calendar', label: 'Eventos', icon: Calendar, value: todayEvents, sub: 'hoje', color: 'from-cyan-500 to-blue-600' },
    { id: 'habits', label: 'Hábitos', icon: CheckSquare, value: `${completedTodayHabits}/${todayHabits.length}`, sub: 'concluídos', color: 'from-green-500 to-emerald-600' },
    { id: 'library', label: 'Biblioteca', icon: BookOpen, value: library.length, sub: 'itens', color: 'from-amber-500 to-orange-600' },
    { id: 'goals', label: 'Metas', icon: Target, value: goals.filter(g => g.status !== 'done').length, sub: 'ativas', color: 'from-pink-500 to-rose-600' },
    { id: 'notes', label: 'Notas', icon: StickyNote, value: notes.length, sub: 'salvas', color: 'from-teal-500 to-cyan-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Bom dia! <span className="inline-block animate-bounce">👋</span>
          </h1>
          <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${darkMode ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-50 text-orange-600'}`}>
            <Flame size={20} />
            <span className="font-bold text-lg">{streak}</span>
            <span className="text-sm">dias</span>
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className={`p-5 rounded-2xl border-l-4 border-primary-500 ${darkMode ? 'bg-surface-800/50' : 'bg-primary-50'}`}>
        <p className={`italic text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>"{quote.text}"</p>
        <p className={`text-xs mt-2 font-medium ${darkMode ? 'text-primary-400' : 'text-primary-600'}`}>— {quote.author}</p>
      </div>

      {/* Quick Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {quickCards.map(card => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => setCurrentModule(card.id)}
              className={`p-4 rounded-2xl transition-smooth hover:scale-105 hover:shadow-lg group
                ${darkMode ? 'bg-surface-800 hover:bg-surface-700' : 'bg-white hover:bg-gray-50 shadow-sm'}
              `}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3`}>
                <Icon size={18} className="text-white" />
              </div>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{card.value}</p>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{card.sub}</p>
              <p className={`text-xs font-medium mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{card.label}</p>
            </button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Productivity */}
        <div className={`p-6 rounded-2xl ${darkMode ? 'bg-surface-800' : 'bg-white shadow-sm'}`}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-primary-500" />
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Produtividade Semanal</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#f1f5f9'} />
              <XAxis dataKey="day" tick={{ fill: darkMode ? '#94a3b8' : '#64748b', fontSize: 12 }} />
              <YAxis tick={{ fill: darkMode ? '#94a3b8' : '#64748b', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1a1f2e' : '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                  color: darkMode ? '#fff' : '#000',
                }}
              />
              <Bar dataKey="hábitos" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="tarefas" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Today's Summary */}
        <div className={`p-6 rounded-2xl ${darkMode ? 'bg-surface-800' : 'bg-white shadow-sm'}`}>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={18} className="text-primary-500" />
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Resumo de Hoje</h3>
          </div>
          <div className="space-y-4">
            {/* Today's habits */}
            <div>
              <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Hábitos do dia</p>
              {todayHabits.length === 0 ? (
                <p className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>Nenhum hábito configurado</p>
              ) : (
                <div className="space-y-2">
                  {todayHabits.slice(0, 4).map(h => (
                    <div key={h.id} className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center text-xs
                        ${habitLogs[today]?.[h.id]
                          ? 'bg-green-500 border-green-500 text-white'
                          : darkMode ? 'border-gray-600' : 'border-gray-300'
                        }
                      `}>
                        {habitLogs[today]?.[h.id] && '✓'}
                      </div>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{h.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming events */}
            <div>
              <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Eventos de hoje</p>
              {events.filter(e => e.date === today).length === 0 ? (
                <p className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>Nenhum evento hoje</p>
              ) : (
                <div className="space-y-2">
                  {events.filter(e => e.date === today).slice(0, 3).map(e => (
                    <div key={e.id} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: e.color || '#8b5cf6' }} />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{e.title}</span>
                      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{e.startTime}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pending tasks */}
            <div>
              <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Tarefas pendentes</p>
              {tasks.filter(t => t.status !== 'done').length === 0 ? (
                <p className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>Tudo em dia! 🎉</p>
              ) : (
                <div className="space-y-2">
                  {tasks.filter(t => t.status !== 'done').slice(0, 3).map(t => (
                    <div key={t.id} className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: t.priority === 'urgente' ? '#ef4444' : t.priority === 'alta' ? '#f97316' : '#8b5cf6' }} />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
