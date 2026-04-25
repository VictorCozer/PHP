import React from 'react';
import { useApp } from '../../context/AppContext';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const { darkMode } = useApp();
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 glass" />
      <div
        className={`relative w-full ${sizes[size]} rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto
          ${darkMode ? 'bg-surface-900 border border-surface-700' : 'bg-white'}
        `}
        onClick={e => e.stopPropagation()}
      >
        <div className={`sticky top-0 flex items-center justify-between p-5 border-b z-10
          ${darkMode ? 'bg-surface-900 border-surface-700' : 'bg-white border-gray-200'}
        `}>
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-smooth ${darkMode ? 'hover:bg-surface-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
