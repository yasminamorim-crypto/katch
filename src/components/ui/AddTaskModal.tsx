import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Clock, PlusCircle, Sparkles } from 'lucide-react';
import type { RoutineTask } from '../../types';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose }) => {
  const { addTask, activeChildId, childrenProfiles } = useApp();

  const [title, setTitle] = useState('');
  const [time, setTime] = useState('15:00');
  const [category, setCategory] = useState<RoutineTask['category']>('nature');
  const [childId, setChildId] = useState(activeChildId);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      time,
      category,
      completed: false,
      childId: childId || activeChildId,
      isNatureActivity: category === 'nature',
    });

    setTitle('');
    setTime('15:00');
    setCategory('nature');
    onClose();
  };

  const categories: { key: RoutineTask['category']; label: string; icon: string }[] = [
    { key: 'nature', label: '🌱 Bem Viver', icon: '🌿' },
    { key: 'study', label: 'Estudo/Lição', icon: '📚' },
    { key: 'school', label: 'Escola', icon: '🏫' },
    { key: 'play', label: 'Brincar/Lazer', icon: '🎮' },
    { key: 'meal', label: 'Alimentação', icon: '🍎' },
    { key: 'wake', label: 'Manhã/Higiene', icon: '☀️' },
    { key: 'sleep', label: 'Dormir/Descanso', icon: '🌙' },
    { key: 'other', label: 'Outro', icon: '⭐' },
  ];

  const quickPicks = [
    '🌿 Piquenique no parque',
    '💧 Regar as plantinhas',
    '📚 Ler uma história',
    '☀️ Caminhada ao ar livre',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-katch-brown/40 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-[400px] bg-white rounded-3xl shadow-2xl border border-katch-sand overflow-hidden flex flex-col animate-slide-up">
        {/* Header */}
        <div className="px-5 py-4 border-b border-katch-sand flex items-center justify-between bg-katch-cream">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-katch-gold/30 flex items-center justify-center text-katch-brown">
              <Sparkles className="w-4 h-4 text-katch-gold-hover" />
            </div>
            <div>
              <h3 className="font-extrabold text-katch-brown text-base font-display">
                Nova Atividade
              </h3>
              <p className="text-[11px] text-katch-brown-soft">
                Adicione um marco à rotina diária
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-katch-sand/40 hover:bg-katch-sand text-katch-brown flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Quick suggestions pills */}
          <div>
            <label className="block text-[10px] font-extrabold text-katch-brown-soft uppercase tracking-wider mb-1.5">
              Sugestões Rápidas (Bem Viver)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {quickPicks.map((pick) => (
                <button
                  type="button"
                  key={pick}
                  onClick={() => {
                    setTitle(pick);
                    setCategory('nature');
                  }}
                  className="px-2.5 py-1 rounded-xl bg-katch-forest-light text-katch-forest text-[11px] font-bold border border-katch-forest/20 hover:bg-emerald-100 transition-colors"
                >
                  {pick}
                </button>
              ))}
            </div>
          </div>

          {/* Child Select */}
          {childrenProfiles.length > 1 && (
            <div>
              <label className="block text-[10px] font-extrabold text-katch-brown uppercase tracking-wider mb-1.5">
                Para quem é esta atividade?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {childrenProfiles.map((child) => (
                  <button
                    type="button"
                    key={child.id}
                    onClick={() => setChildId(child.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border text-center transition-all ${
                      childId === child.id
                        ? 'bg-katch-gold/25 border-katch-gold text-katch-brown ring-2 ring-katch-gold/30'
                        : 'bg-katch-cream border-katch-sand text-katch-brown-soft'
                    }`}
                  >
                    {child.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-[10px] font-extrabold text-katch-brown uppercase tracking-wider mb-1.5">
              Nome da Atividade
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Piquenique, Banho, Lição..."
              className="w-full bg-katch-cream border border-katch-sand rounded-xl px-3.5 py-2.5 text-xs font-bold text-katch-brown placeholder-katch-brown-soft/60 focus:outline-hidden focus:border-katch-gold focus:bg-white"
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-[10px] font-extrabold text-katch-brown uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-katch-gold" />
              Horário Previsto
            </label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-katch-cream border border-katch-sand rounded-xl px-3.5 py-2.5 text-xs font-black text-katch-brown focus:outline-hidden focus:border-katch-gold focus:bg-white"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[10px] font-extrabold text-katch-brown uppercase tracking-wider mb-1.5">
              Categoria
            </label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={`flex items-center gap-2 p-2 rounded-xl text-xs font-bold border transition-all text-left ${
                    category === cat.key
                      ? 'bg-katch-gold/25 border-katch-gold text-katch-brown'
                      : 'bg-katch-cream border-katch-sand text-katch-brown-soft hover:border-katch-gold/40'
                  }`}
                >
                  <span className="text-sm">{cat.icon}</span>
                  <span className="truncate">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-katch-gold hover:bg-katch-gold-hover text-katch-brown font-black py-3 rounded-2xl shadow-gold flex items-center justify-center gap-2 transition-all tap-effect text-xs uppercase tracking-wider"
            >
              <PlusCircle className="w-4 h-4" />
              ADICIONAR À ROTINA
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
