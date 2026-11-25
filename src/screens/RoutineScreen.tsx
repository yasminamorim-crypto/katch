import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import KarlaCompanion from '../components/mascot/KarlaCompanion';
import AddTaskModal from '../components/ui/AddTaskModal';
import {
  CheckCircle2,
  Circle,
  Plus,
  RotateCcw,
  Trash2,
  Award,
} from 'lucide-react';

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
    setActiveTab,
  } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<'today' | 'tomorrow'>('today');

  const todayLabel = new Date().toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).replace('.', '').toUpperCase();

  return (
    <div className="flex flex-col min-h-screen bg-katch-cream pb-28">
      {/* Top Banner */}
      <div className="px-5 pt-6 pb-2 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-katch-forest bg-katch-forest-light px-3 py-1 rounded-full border border-katch-forest/20">
              Rotina & Hábitos
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-katch-brown tracking-tight font-display mt-2">
              {role === 'child' ? 'Minha Rotina ⭐' : `Rotina de ${activeChild?.name.split(' ')[0] || 'Leo'}`}
            </h1>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-katch-gold hover:bg-katch-gold-hover text-katch-brown rounded-2xl shadow-gold text-xs font-black transition-all tap-effect"
            title="Adicionar nova atividade"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Adicionar</span>
          </button>
        </div>

        {/* Karla Companion in Motivational / Proud mode */}
        <KarlaCompanion
          variant={progressPercentage === 100 ? 'heart' : 'welcome'}
          context="routine"
          defaultMessage={
            progressPercentage === 100
              ? 'Incrível! Todas as tarefas foram cumpridas com muito carinho hoje!'
              : nextTask
              ? `A próxima atividade é "${nextTask.title}". Vamos juntos?`
              : 'Vamos cumprir os pequenos passos do dia!'
          }
          actionLabel="Adicionar Missão da Natureza"
          onActionClick={() => setActiveTab('wellness')}
        />

        {/* Minimalist Day Selector & Clean Progress */}
        <div className="bg-white border border-katch-sand rounded-3xl p-5 shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            {/* Day Selector Pills */}
            <div className="flex items-center bg-katch-cream-dark/60 p-1 rounded-2xl border border-katch-sand">
              <button
                onClick={() => setSelectedDay('today')}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  selectedDay === 'today'
                    ? 'bg-white text-katch-brown shadow-xs'
                    : 'text-katch-brown-soft hover:text-katch-brown'
                }`}
              >
                Hoje ({todayLabel})
              </button>
              <button
                onClick={() => setSelectedDay('tomorrow')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedDay === 'tomorrow'
                    ? 'bg-white text-katch-brown shadow-xs'
                    : 'text-katch-brown-soft hover:text-katch-brown'
                }`}
              >
                Amanhã
              </button>
            </div>

            <button
              onClick={resetAllDemoData}
              className="text-[11px] font-bold text-katch-brown-soft hover:text-katch-brown flex items-center gap-1 transition-colors"
              title="Restaurar dados padrão"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Restaurar</span>
            </button>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex items-center justify-between text-xs font-black mb-1.5 text-katch-brown">
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-katch-forest" />
                <span>{completedTasksCount} de {totalTasksCount} atividades feitas</span>
              </span>
              <span className="text-katch-forest font-black">{progressPercentage}%</span>
            </div>

            <div className="w-full bg-katch-cream-dark h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-katch-forest h-full rounded-full transition-all duration-500 shadow-xs"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Clean Routine Cards */}
      <div className="px-5 py-3 space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-katch-sand text-center space-y-3">
            <p className="text-sm font-bold text-katch-brown">Nenhuma atividade agendada.</p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 bg-katch-gold text-katch-brown font-extrabold text-xs rounded-xl shadow-gold"
            >
              Adicionar Tarefa
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isDone = task.completed;
            const isNext = nextTask?.id === task.id;

            return (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`bg-white rounded-3xl p-4 sm:p-5 border transition-all duration-200 shadow-soft flex items-center justify-between gap-3 cursor-pointer tap-effect ${
                  isNext
                    ? 'border-katch-gold bg-gradient-to-r from-white to-amber-50/50 shadow-soft-md'
                    : isDone
                    ? 'border-katch-sand/70 bg-white/70 opacity-75'
                    : 'border-katch-sand hover:border-katch-gold/50'
                }`}
              >
                {/* 1. Horário + 2. Título */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="shrink-0">
                    {isDone ? (
                      <div className="w-8 h-8 rounded-xl bg-katch-forest text-white flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    ) : isNext ? (
                      <div className="w-8 h-8 rounded-xl bg-katch-gold text-katch-brown flex items-center justify-center font-black">
                        ★
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-xl bg-katch-cream-dark border border-katch-sand flex items-center justify-center text-katch-brown-soft">
                        <Circle className="w-4 h-4 stroke-[2]" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs font-black text-katch-brown-soft font-mono block">
                      {task.time}
                    </span>
                    <h3
                      className={`text-sm sm:text-base font-extrabold truncate ${
                        isDone ? 'line-through text-katch-brown-soft' : 'text-katch-brown'
                      }`}
                    >
                      {task.title}
                    </h3>
                  </div>
                </div>

                {/* 3. Status Tag */}
                <div className="shrink-0 flex items-center gap-2">
                  {isDone ? (
                    <span className="text-[10px] font-black text-katch-forest bg-katch-forest-light px-2.5 py-1 rounded-full border border-katch-forest/20">
                      Concluída ✓
                    </span>
                  ) : isNext ? (
                    <span className="text-[10px] font-black text-katch-brown bg-katch-gold px-2.5 py-1 rounded-full shadow-xs">
                      Agora ★
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-katch-brown-soft bg-katch-cream-dark px-2.5 py-1 rounded-full">
                      Depois ○
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTask(task.id);
                    }}
                    className="p-1.5 text-katch-sand hover:text-katch-coral transition-colors rounded-lg"
                    title="Excluir atividade"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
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
