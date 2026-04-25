import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Zap, CheckSquare, Calendar, Target, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: Zap,
    title: 'Bem-vindo ao FlowLife!',
    description: 'Seu sistema completo de produtividade pessoal. Organize sua vida, acompanhe seus hábitos e alcance suas metas.',
    color: 'from-primary-500 to-primary-700',
  },
  {
    icon: CheckSquare,
    title: 'Hábitos & Tarefas',
    description: 'Crie hábitos diários, gerencie tarefas com prioridades, use o timer Pomodoro e acompanhe seu progresso com streaks.',
    color: 'from-green-500 to-emerald-700',
  },
  {
    icon: Calendar,
    title: 'Calendário & Eventos',
    description: 'Visualize seus compromissos em diferentes formatos. Organize eventos por categorias com cores personalizadas.',
    color: 'from-cyan-500 to-blue-700',
  },
  {
    icon: Target,
    title: 'Metas & Finanças',
    description: 'Defina metas de curto e longo prazo, acompanhe marcos e gerencie suas finanças pessoais com gráficos.',
    color: 'from-amber-500 to-orange-700',
  },
  {
    icon: Sparkles,
    title: 'Tudo pronto!',
    description: 'Seus dados são salvos automaticamente no navegador. Exporte backups a qualquer momento. Vamos começar!',
    color: 'from-primary-500 to-pink-600',
  },
];

const Onboarding = () => {
  const { completeOnboarding, darkMode } = useApp();
  const [step, setStep] = useState(0);

  const current = steps[step];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 glass">
      <div className={`w-full max-w-lg mx-4 rounded-2xl p-8 shadow-2xl transition-smooth
        ${darkMode ? 'bg-surface-900' : 'bg-white'}
      `}>
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center mx-auto mb-6`}>
          <Icon size={36} className="text-white" />
        </div>

        <h2 className={`text-2xl font-bold text-center mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {current.title}
        </h2>
        <p className={`text-center mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {current.description}
        </p>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-smooth ${i === step ? 'w-8 bg-primary-500' : 'w-2 bg-gray-600'}`}
            />
          ))}
        </div>

        <div className="flex justify-between">
          {step > 0 ? (
            <button
              onClick={() => setStep(s => s - 1)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-smooth
                ${darkMode ? 'text-gray-400 hover:text-white hover:bg-surface-800' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}
              `}
            >
              <ArrowLeft size={16} /> Anterior
            </button>
          ) : <div />}

          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-smooth"
            >
              Próximo <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={completeOnboarding}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary-600 to-pink-600 text-white rounded-xl hover:opacity-90 transition-smooth"
            >
              Começar! <Sparkles size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
