import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search, Sun, Moon, Download, Upload, Menu, X
} from 'lucide-react';

const Header = () => {
  const {
    darkMode, toggleDarkMode, sidebarOpen, toggleSidebar,
    searchOpen, setSearchOpen, exportData, importData,
    tasks, events, notes, library, setCurrentModule
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); return; }
    const q = searchQuery.toLowerCase();
    const results = [];
    tasks.forEach(t => {
      if (t.title.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q))
        results.push({ type: 'Tarefa', title: t.title, module: 'tasks' });
    });
    events.forEach(e => {
      if (e.title.toLowerCase().includes(q) || (e.description || '').toLowerCase().includes(q))
        results.push({ type: 'Evento', title: e.title, module: 'calendar' });
    });
    notes.forEach(n => {
      if (n.title.toLowerCase().includes(q) || (n.content || '').toLowerCase().includes(q))
        results.push({ type: 'Nota', title: n.title, module: 'notes' });
    });
    library.forEach(l => {
      if (l.title.toLowerCase().includes(q) || (l.author || '').toLowerCase().includes(q))
        results.push({ type: 'Biblioteca', title: l.title, module: 'library' });
    });
    setSearchResults(results.slice(0, 10));
  }, [searchQuery, tasks, events, notes, library]);

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      importData(ev.target.result);
      window.location.reload();
    };
    reader.readAsText(file);
  };

  return (
    <header className={`h-16 flex items-center justify-between px-6 border-b transition-smooth
      ${darkMode ? 'bg-surface-900/80 border-surface-800 glass' : 'bg-white/80 border-gray-200 glass'}
    `}>
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden p-2 rounded-lg hover:bg-primary-500/10">
          <Menu size={20} className={darkMode ? 'text-gray-300' : 'text-gray-600'} />
        </button>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <div className={`flex items-center rounded-xl px-3 py-2 ${darkMode ? 'bg-surface-800' : 'bg-gray-100'}`}>
                <Search size={16} className={darkMode ? 'text-gray-400' : 'text-gray-500'} />
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Buscar em tudo..."
                  className={`ml-2 bg-transparent outline-none text-sm w-64 ${darkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`}
                />
              </div>
              <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="p-1">
                <X size={16} className={darkMode ? 'text-gray-400' : 'text-gray-500'} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className={`p-2 rounded-xl transition-smooth ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            >
              <Search size={20} />
            </button>
          )}

          {searchResults.length > 0 && searchOpen && (
            <div className={`absolute right-0 top-12 w-80 rounded-xl shadow-2xl border overflow-hidden z-50
              ${darkMode ? 'bg-surface-800 border-surface-700' : 'bg-white border-gray-200'}
            `}>
              {searchResults.map((r, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrentModule(r.module); setSearchOpen(false); setSearchQuery(''); }}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-smooth
                    ${darkMode ? 'hover:bg-surface-700' : 'hover:bg-gray-50'}
                  `}
                >
                  <span className="text-xs font-medium text-primary-500 bg-primary-500/10 px-2 py-0.5 rounded">{r.type}</span>
                  <span className={`text-sm truncate ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{r.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className={`p-2 rounded-xl transition-smooth ${darkMode ? 'hover:bg-surface-800 text-yellow-400' : 'hover:bg-gray-100 text-gray-500'}`}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Export */}
        <button
          onClick={exportData}
          className={`p-2 rounded-xl transition-smooth ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
          title="Exportar backup"
        >
          <Download size={20} />
        </button>

        {/* Import */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className={`p-2 rounded-xl transition-smooth ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
          title="Importar backup"
        >
          <Upload size={20} />
        </button>
        <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
      </div>
    </header>
  );
};

export default Header;
