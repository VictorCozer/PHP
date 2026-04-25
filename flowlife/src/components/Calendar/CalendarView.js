import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import Modal from '../Common/Modal';
import { generateId, categoryColors } from '../../utils/storage';
import {
  ChevronLeft, ChevronRight, Plus, Edit3, Trash2, Clock
} from 'lucide-react';
import {
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  addDays, addMonths, subMonths, isSameMonth, isSameDay, isToday,
  addWeeks, subWeeks, parseISO
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

const categories = ['Trabalho', 'Pessoal', 'Saúde', 'Estudos', 'Lazer'];
const defaultEvent = { title: '', description: '', date: '', startTime: '09:00', endTime: '10:00', color: '#8b5cf6', category: 'Pessoal' };

const CalendarView = () => {
  const { darkMode, events, setEvents } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState(defaultEvent);
  const [selectedDate, setSelectedDate] = useState(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const calendarDays = useMemo(() => {
    const days = [];
    let day = calStart;
    while (day <= calEnd) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [currentDate]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 0 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [currentDate]);

  const navigate = (dir) => {
    if (view === 'month') setCurrentDate(dir > 0 ? addMonths(currentDate, 1) : subMonths(currentDate, 1));
    else if (view === 'week') setCurrentDate(dir > 0 ? addWeeks(currentDate, 1) : subWeeks(currentDate, 1));
    else setCurrentDate(addDays(currentDate, dir));
  };

  const openNewEvent = (date) => {
    setFormData({ ...defaultEvent, date: format(date || new Date(), 'yyyy-MM-dd') });
    setEditingEvent(null);
    setShowModal(true);
  };

  const openEditEvent = (event) => {
    setFormData(event);
    setEditingEvent(event);
    setShowModal(true);
  };

  const saveEvent = () => {
    if (!formData.title.trim()) return;
    if (editingEvent) {
      setEvents(prev => prev.map(e => e.id === editingEvent.id ? { ...formData } : e));
    } else {
      setEvents(prev => [...prev, { ...formData, id: generateId() }]);
    }
    setShowModal(false);
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    setShowModal(false);
  };

  const getEventsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return events.filter(e => e.date === dateStr);
  };

  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const hours = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Calendário</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex rounded-xl overflow-hidden ${darkMode ? 'bg-surface-800' : 'bg-gray-100'}`}>
            {['month', 'week', 'day'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 text-sm font-medium transition-smooth
                  ${view === v ? 'bg-primary-600 text-white' : darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}
                `}
              >
                {v === 'month' ? 'Mês' : v === 'week' ? 'Semana' : 'Dia'}
              </button>
            ))}
          </div>
          <button
            onClick={() => openNewEvent(currentDate)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-smooth text-sm"
          >
            <Plus size={16} /> Evento
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className={`p-2 rounded-xl transition-smooth ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}>
          <ChevronLeft size={20} />
        </button>
        <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {view === 'month' && format(currentDate, "MMMM 'de' yyyy", { locale: ptBR })}
          {view === 'week' && `Semana de ${format(weekDays[0], 'd MMM', { locale: ptBR })} - ${format(weekDays[6], 'd MMM', { locale: ptBR })}`}
          {view === 'day' && format(currentDate, "d 'de' MMMM, EEEE", { locale: ptBR })}
        </h2>
        <button onClick={() => navigate(1)} className={`p-2 rounded-xl transition-smooth ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}>
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Month View */}
      {view === 'month' && (
        <div className={`rounded-2xl overflow-hidden ${darkMode ? 'bg-surface-800' : 'bg-white shadow-sm'}`}>
          <div className="grid grid-cols-7">
            {dayNames.map(d => (
              <div key={d} className={`p-3 text-center text-xs font-semibold ${darkMode ? 'text-gray-500 bg-surface-850' : 'text-gray-500 bg-gray-50'}`}>
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {calendarDays.map((day, i) => {
              const dayEvents = getEventsForDate(day);
              const isCurrentMonth = isSameMonth(day, currentDate);
              return (
                <div
                  key={i}
                  onClick={() => openNewEvent(day)}
                  className={`min-h-[100px] p-2 border cursor-pointer transition-smooth
                    ${darkMode ? 'border-surface-700 hover:bg-surface-700' : 'border-gray-100 hover:bg-gray-50'}
                    ${!isCurrentMonth ? 'opacity-40' : ''}
                  `}
                >
                  <span className={`text-sm font-medium inline-flex w-7 h-7 items-center justify-center rounded-full
                    ${isToday(day) ? 'bg-primary-600 text-white' : darkMode ? 'text-gray-300' : 'text-gray-700'}
                  `}>
                    {format(day, 'd')}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 3).map(ev => (
                      <div
                        key={ev.id}
                        onClick={(e) => { e.stopPropagation(); openEditEvent(ev); }}
                        className="text-xs px-1.5 py-0.5 rounded truncate text-white font-medium"
                        style={{ backgroundColor: ev.color || '#8b5cf6' }}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>+{dayEvents.length - 3}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Week View */}
      {view === 'week' && (
        <div className={`rounded-2xl overflow-hidden ${darkMode ? 'bg-surface-800' : 'bg-white shadow-sm'}`}>
          <div className="grid grid-cols-7">
            {weekDays.map((day, i) => (
              <div
                key={i}
                onClick={() => openNewEvent(day)}
                className={`min-h-[300px] p-3 border-r cursor-pointer transition-smooth
                  ${darkMode ? 'border-surface-700 hover:bg-surface-700' : 'border-gray-100 hover:bg-gray-50'}
                `}
              >
                <div className="text-center mb-3">
                  <p className={`text-xs font-medium ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{dayNames[i]}</p>
                  <p className={`text-lg font-bold mt-1 ${isToday(day) ? 'text-primary-500' : darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {format(day, 'd')}
                  </p>
                </div>
                <div className="space-y-1">
                  {getEventsForDate(day).map(ev => (
                    <div
                      key={ev.id}
                      onClick={(e) => { e.stopPropagation(); openEditEvent(ev); }}
                      className="text-xs p-2 rounded-lg text-white"
                      style={{ backgroundColor: ev.color || '#8b5cf6' }}
                    >
                      <p className="font-medium truncate">{ev.title}</p>
                      <p className="opacity-80">{ev.startTime} - {ev.endTime}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day View */}
      {view === 'day' && (
        <div className={`rounded-2xl overflow-hidden ${darkMode ? 'bg-surface-800' : 'bg-white shadow-sm'}`}>
          <div className="max-h-[600px] overflow-y-auto">
            {hours.map(hour => {
              const hourEvents = events.filter(e => e.date === format(currentDate, 'yyyy-MM-dd') && e.startTime?.startsWith(hour.split(':')[0]));
              return (
                <div key={hour} className={`flex border-b min-h-[60px] ${darkMode ? 'border-surface-700' : 'border-gray-100'}`}>
                  <div className={`w-20 p-2 text-xs font-medium flex-shrink-0 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {hour}
                  </div>
                  <div className="flex-1 p-1">
                    {hourEvents.map(ev => (
                      <div
                        key={ev.id}
                        onClick={() => openEditEvent(ev)}
                        className="text-sm p-2 rounded-lg text-white cursor-pointer mb-1"
                        style={{ backgroundColor: ev.color || '#8b5cf6' }}
                      >
                        <p className="font-medium">{ev.title}</p>
                        <p className="text-xs opacity-80">{ev.startTime} - {ev.endTime}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Event Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingEvent ? 'Editar Evento' : 'Novo Evento'}>
        <div className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Título</label>
            <input
              value={formData.title}
              onChange={e => setFormData(p => ({ ...p, title: e.target.value }))}
              className={`w-full px-4 py-2.5 rounded-xl outline-none transition-smooth
                ${darkMode ? 'bg-surface-800 text-white border border-surface-700 focus:border-primary-500' : 'bg-gray-100 text-gray-900 focus:bg-white border border-transparent focus:border-primary-500'}
              `}
              placeholder="Nome do evento"
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Descrição</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
              className={`w-full px-4 py-2.5 rounded-xl outline-none transition-smooth resize-none h-20
                ${darkMode ? 'bg-surface-800 text-white border border-surface-700 focus:border-primary-500' : 'bg-gray-100 text-gray-900 focus:bg-white border border-transparent focus:border-primary-500'}
              `}
              placeholder="Descrição opcional"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Data</label>
              <input
                type="date"
                value={formData.date}
                onChange={e => setFormData(p => ({ ...p, date: e.target.value }))}
                className={`w-full px-4 py-2.5 rounded-xl outline-none transition-smooth
                  ${darkMode ? 'bg-surface-800 text-white border border-surface-700 focus:border-primary-500' : 'bg-gray-100 text-gray-900 focus:bg-white border border-transparent focus:border-primary-500'}
                `}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Categoria</label>
              <select
                value={formData.category}
                onChange={e => setFormData(p => ({ ...p, category: e.target.value, color: categoryColors[e.target.value] || '#8b5cf6' }))}
                className={`w-full px-4 py-2.5 rounded-xl outline-none transition-smooth
                  ${darkMode ? 'bg-surface-800 text-white border border-surface-700' : 'bg-gray-100 text-gray-900 border border-transparent'}
                `}
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Início</label>
              <input
                type="time"
                value={formData.startTime}
                onChange={e => setFormData(p => ({ ...p, startTime: e.target.value }))}
                className={`w-full px-4 py-2.5 rounded-xl outline-none transition-smooth
                  ${darkMode ? 'bg-surface-800 text-white border border-surface-700' : 'bg-gray-100 text-gray-900 border border-transparent'}
                `}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Fim</label>
              <input
                type="time"
                value={formData.endTime}
                onChange={e => setFormData(p => ({ ...p, endTime: e.target.value }))}
                className={`w-full px-4 py-2.5 rounded-xl outline-none transition-smooth
                  ${darkMode ? 'bg-surface-800 text-white border border-surface-700' : 'bg-gray-100 text-gray-900 border border-transparent'}
                `}
              />
            </div>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Cor</label>
            <div className="flex gap-2">
              {Object.values(categoryColors).concat(['#6366f1', '#14b8a6', '#f43f5e']).map(c => (
                <button
                  key={c}
                  onClick={() => setFormData(p => ({ ...p, color: c }))}
                  className={`w-8 h-8 rounded-full transition-smooth ${formData.color === c ? 'ring-2 ring-offset-2 ring-primary-500' : ''}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={saveEvent} className="flex-1 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-smooth font-medium">
              {editingEvent ? 'Salvar' : 'Criar Evento'}
            </button>
            {editingEvent && (
              <button onClick={() => deleteEvent(editingEvent.id)} className="px-4 py-2.5 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-smooth">
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CalendarView;
