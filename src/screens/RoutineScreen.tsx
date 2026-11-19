import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaMascot from '../components/mascot/KarlaMascot';
import AddTaskModal from '../components/ui/AddTaskModal';
import {
  CheckCircle2,
  Circle,
  Plus,
  Clock,
  Sparkles,
  Calendar,
  RotateCcw,
  Trash2,
  Star,
  Award,
} from 'lucide-react';
import type { RoutineTask } from '../types';

export const RoutineScreen: React.FC = () => {
  const {
    filteredTasks,
    nextTask,
    completedTasksCount,
    totalTasksCount,
    progressPercentage,
    toggleTask,
    deleteTask,
    activeChild,
    role,
    resetAllDemoData,
  } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Formatted date string (e.g. QUARTA-FEIRA • 18 NOV or similar)
  const todayDateString = () => {
    const now = new Date();
    const weekday = now.toLocaleDateString('pt-BR', { weekday: 'long' }).toUpperCase();
    const day = now.getDate();
    const month = now.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase();
    return `${weekday} • ${day} ${month}`;
  };

  const getCategoryIcon = (category: RoutineTask['category']) => {
    switch (category) {
      case 'wake':
        return '☀️';
      case 'meal':
        return '🍎';
      case 'school':
        return '🏫';
      case 'study':
        return '📚';
      case 'play':
        return '🎮';
      case 'sleep':
        return '🌙';
      default:
        return '⭐';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-24">
      {/* Header Banner */}
      <div className="bg-white border-b border-katch-sand px-5 pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-katch-sand/40 text-katch-brown text-[11px] font-extrabold uppercase tracking-wider mb-2 border border-katch-sand">
              <Calendar className="w-3 h-3 text-katch-gold" />
              <span>{todayDateString()}</span>
            </div>
            <h1 className="text-2xl font-black text-katch-brown tracking-tight font-display">
              {role === 'child' ? 'Minha Rotina ⭐' : `Rotina de ${activeChild?.name.split(' ')[0]}`}
            </h1>
            <p className="text-xs text-katch-brown-soft font-semibold mt-0.5">
              Confira o que vem a seguir!
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="w-12 h-12 rounded-2xl bg-katch-gold/30 border border-katch-gold flex items-center justify-center shrink-0">
              <KarlaMascot variant="welcome" size={42} animate={false} />
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-extrabold text-xs px-3 py-1.5 rounded-xl shadow-xs flex items-center gap-1 transition-all tap-effect"
              title="Adicionar nova atividade"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Nova</span>
            </button>
          </div>
        </div>

        {/* Progress Card */}
        <div className="mt-4 bg-gradient-to-r from-amber-50 to-katch-gold-light/70 border border-katch-gold/40 rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-black mb-1.5 text-katch-brown">
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-katch-gold-hover" />
              <span>{completedTasksCount} de {totalTasksCount} atividades concluídas</span>
            </span>
            <span className="text-katch-forest font-extrabold text-sm">{progressPercentage}%</span>
          </div>

          <div className="w-full bg-white/80 h-3 rounded-full overflow-hidden p-0.5 border border-katch-sand/70">
            <div
              className="bg-katch-forest h-full rounded-full transition-all duration-500 shadow-xs"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {progressPercentage === 100 && (
            <p className="text-[11px] font-bold text-katch-forest mt-2 text-center animate-bounce">
              🎉 Que dia incrível! Você completou 100% da rotina!
            </p>
          )}
        </div>
      </div>

      {/* Routine Timeline */}
      <div className="px-5 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-katch-brown-soft uppercase tracking-wider">
            Linha do Tempo
          </span>
          <button
            onClick={resetAllDemoData}
            className="text-[11px] font-bold text-katch-brown-soft hover:text-katch-brown flex items-center gap-1 transition-colors"
            title="Restaurar lista original de tarefas"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restaurar Padrão</span>
          </button>
        </div>

        {/* Timeline Items List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-3xl border border-katch-sand p-6">
              <KarlaMascot variant="peeking" size={90} />
              <h3 className="font-extrabold text-base text-katch-brown mt-3">
                Nenhuma atividade agendada
              </h3>
              <p className="text-xs text-katch-brown-soft mt-1">
                Toque no botão "+" para adicionar a primeira tarefa do dia!
              </p>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="mt-4 bg-katch-gold text-katch-brown font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-xs inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Adicionar Tarefa
              </button>
            </div>
          ) : (
            filteredTasks.map((task) => {
              const isNext = nextTask?.id === task.id;
              const isDone = task.completed;

              return (
                <div
                  key={task.id}
                  className={`relative rounded-3xl p-4 transition-all duration-200 border-2 flex items-center gap-3.5 shadow-soft tap-effect ${
                    isDone
                      ? 'bg-white/70 border-katch-forest/30 text-katch-brown-soft opacity-85'
                      : isNext
                      ? 'bg-gradient-to-r from-amber-50 to-katch-gold-light/60 border-katch-gold ring-2 ring-katch-gold/30 scale-[1.02]'
                      : 'bg-white border-katch-sand hover:border-katch-gold/40'
                  }`}
                >
                  {/* Status Toggle Button */}
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="shrink-0 transition-transform active:scale-90"
                    aria-label={isDone ? 'Marcar como pendente' : 'Marcar como concluída'}
                  >
                    {isDone ? (
                      <div className="w-10 h-10 rounded-2xl bg-katch-forest text-white flex items-center justify-center shadow-xs">
                        <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                      </div>
                    ) : isNext ? (
                      <div className="w-10 h-10 rounded-2xl bg-katch-gold text-katch-brown flex items-center justify-center shadow-gold animate-bounce-subtle">
                        <Star className="w-5 h-5 fill-katch-brown stroke-[2]" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-2xl bg-katch-cream border-2 border-katch-sand flex items-center justify-center text-katch-brown-soft">
                        <Circle className="w-5 h-5 stroke-[2]" />
                      </div>
                    )}
                  </button>

                  {/* Task Content */}
                  <div
                    onClick={() => toggleTask(task.id)}
                    className="flex-1 min-w-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-katch-brown flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-katch-gold-hover" />
                        {task.time}
                      </span>

                      {isDone && (
                        <span className="text-[10px] font-bold text-katch-forest bg-katch-forest-light px-2 py-0.5 rounded-full border border-katch-forest/20">
                          Concluída ✓
                        </span>
                      )}

                      {isNext && (
                        <span className="text-[10px] font-black text-katch-brown bg-katch-gold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-0.5">
                          <span>★ Próxima atividade</span>
                        </span>
                      )}

                      {!isDone && !isNext && (
                        <span className="text-[10px] font-semibold text-katch-brown-soft bg-katch-sand/40 px-2 py-0.5 rounded-full">
                          Mais tarde ○
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-base">{getCategoryIcon(task.category)}</span>
                      <h3
                        className={`text-sm sm:text-base font-extrabold truncate ${
                          isDone
                            ? 'line-through text-katch-brown-soft'
                            : 'text-katch-brown'
                        }`}
                      >
                        {task.title}
                      </h3>
                    </div>

                    {isDone && task.completedAt && (
                      <p className="text-[10px] text-katch-forest mt-0.5 font-semibold">
                        Feito às {task.completedAt}
                      </p>
                    )}
                  </div>

                  {/* Actions / Delete */}
                  <div className="flex items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTask(task.id);
                      }}
                      className="p-1.5 text-katch-sand hover:text-katch-coral hover:bg-katch-coral-light rounded-lg transition-colors"
                      title="Excluir tarefa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Motivational Tip from Karla */}
        <div className="bg-white rounded-3xl p-4 border border-katch-sand shadow-soft flex items-center gap-3.5 mt-4">
          <div className="w-12 h-12 rounded-2xl bg-katch-gold/25 border border-katch-gold/50 flex items-center justify-center shrink-0">
            <KarlaMascot variant="heart" size={38} animate={false} />
          </div>
          <div>
            <h4 className="text-xs font-black text-katch-brown font-display flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-katch-gold-hover" />
              Dica da Karla
            </h4>
            <p className="text-xs text-katch-brown-soft mt-0.5 leading-snug">
              Crianças que cumprem pequenas rotinas diárias desenvolvem mais confiança e foco escolar!
            </p>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default RoutineScreen;
