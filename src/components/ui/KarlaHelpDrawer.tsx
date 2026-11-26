import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import KarlaMascot from '../mascot/KarlaMascot';
import { X, Send, Sparkles, Shield, Clock, MapPin, Heart } from 'lucide-react';

interface FaqItem {
  id: string;
  icon: React.ReactNode;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: '1',
    icon: <Clock className="w-4 h-4 text-katch-gold" />,
    question: 'Como a rotina ajuda na segurança?',
    answer:
      'Eu monitoro as atividades do dia (acordar, escola, lição e sono). Se uma atividade atrasar ou não for marcada, aviso os responsáveis com delicadeza para saber se está tudo bem! ⏰',
  },
  {
    id: '2',
    icon: <MapPin className="w-4 h-4 text-katch-forest" />,
    question: 'O que são as Zonas Seguras?',
    answer:
      'Zonas Seguras são locais confiáveis como Casa, Escola ou Casa dos Avós. Quando as crianças entram ou saem desses perímetros, você recebe um aviso automático imediato! 🏡🏫',
  },
  {
    id: '3',
    icon: <Shield className="w-4 h-4 text-katch-forest" />,
    question: 'Como alternar entre Responsável e Criança?',
    answer:
      'Você pode trocar rapidamente tocando no botão "Pais/Kids" no topo superior direito ou indo nas Configurações do app. O modo Criança é focado e gamificado para facilitar o cumprimento das tarefas! ⭐',
  },
  {
    id: '4',
    icon: <Sparkles className="w-4 h-4 text-katch-gold" />,
    question: 'Como a Karla avisa a família?',
    answer:
      'Eu envio notificações push amigáveis e relatórios diários de tranquilidade. Meu lema é: Karla observa, cuida e avisa com muito carinho! 💛🦉',
  },
];

export const KarlaHelpDrawer: React.FC = () => {
  const { isKarlaHelpOpen, setIsKarlaHelpOpen, role } = useApp();
  const [customMsg, setCustomMsg] = useState('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'karla' | 'user'; text: string }[]>([
    {
      sender: 'karla',
      text:
        role === 'child'
          ? 'Oi, pequeno(a) explorador(a)! Eu sou a Karla! 🦉 Precisa de ajuda com suas tarefas de hoje?'
          : 'Olá! Sou a Karla, a corujinha guardiã da sua família. Como posso te apoiar hoje com a rotina e segurança?',
    },
  ]);

  if (!isKarlaHelpOpen) return null;

  const handleSelectFaq = (faq: FaqItem) => {
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: faq.question },
      { sender: 'karla', text: faq.answer },
    ]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;

    const query = customMsg.trim();
    setCustomMsg('');

    setChatMessages((prev) => [...prev, { sender: 'user', text: query }]);

    setTimeout(() => {
      let reply =
        'Compreendo perfeitamente! Estou de olho em todos os detalhes da rotina para manter a tranquilidade da casa. Se precisar cadastrar uma nova atividade, use o botão "+" na tela de Rotina! 🦉💛';

      if (query.toLowerCase().includes('escola') || query.toLowerCase().includes('mapa')) {
        reply =
          'O mapa em tempo real mostra se a criança já chegou na escola e a bateria do dispositivo. Você pode abrir a aba "Mapa" a qualquer momento!';
      } else if (query.toLowerCase().includes('tarefa') || query.toLowerCase().includes('rotina')) {
        reply =
          'Marcar as tarefas como concluídas é super divertido e incentiva a autonomia da criança com confetes e estrelinhas!';
      }

      setChatMessages((prev) => [...prev, { sender: 'karla', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-katch-brown/40 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-[430px] bg-katch-cream rounded-t-3xl sm:rounded-3xl shadow-2xl border border-katch-sand overflow-hidden flex flex-col max-h-[88vh] animate-slide-up">
        {/* Drawer Header */}
        <div className="bg-white/80 border-b border-katch-sand px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-katch-gold/30 flex items-center justify-center overflow-hidden border border-katch-gold p-1 shadow-xs">
              <KarlaMascot variant="support" size={42} animate={false} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-katch-brown text-base font-display">
                  Fale com a Karla
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
              </div>
              <p className="text-xs text-katch-brown-soft">
                Sua assistente inteligente de segurança
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsKarlaHelpOpen(false)}
            className="w-8 h-8 rounded-full bg-katch-sand/40 hover:bg-katch-sand text-katch-brown flex items-center justify-center transition-colors tap-effect"
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat / FAQs Body */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {/* Messages */}
          <div className="space-y-3">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'karla' && (
                  <div className="w-8 h-8 rounded-full bg-katch-gold/40 border border-katch-gold/60 flex items-center justify-center shrink-0 mt-1 overflow-hidden p-0.5">
                    <KarlaMascot variant="support" size={26} animate={false} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-katch-gold text-katch-brown font-semibold rounded-br-xs shadow-xs'
                      : 'bg-white text-katch-brown border border-katch-sand rounded-bl-xs shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick FAQ Pills */}
          <div className="pt-2">
            <p className="text-[11px] font-bold text-katch-brown-soft uppercase tracking-wider mb-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-katch-gold" />
              Dúvidas Frequentes da Família
            </p>
            <div className="space-y-1.5">
              {FAQS.map((faq) => (
                <button
                  key={faq.id}
                  onClick={() => handleSelectFaq(faq)}
                  className="w-full text-left bg-white hover:bg-katch-gold-light/60 border border-katch-sand hover:border-katch-gold/50 rounded-xl px-3 py-2 text-xs font-semibold text-katch-brown transition-all flex items-center gap-2 tap-effect"
                >
                  <span className="shrink-0">{faq.icon}</span>
                  <span className="truncate flex-1">{faq.question}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sweet motto card */}
          <div className="bg-gradient-to-r from-katch-gold-light to-amber-50 rounded-2xl p-3 border border-katch-gold/40 flex items-center gap-3">
            <Heart className="w-5 h-5 text-katch-gold shrink-0 fill-katch-gold" />
            <p className="text-xs text-katch-brown font-medium">
              <span className="font-bold">Lembrete da Karla:</span> A tranquilidade dos pais
              nasce da autonomia segura dos filhos.
            </p>
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 bg-white border-t border-katch-sand flex items-center gap-2"
        >
          <input
            type="text"
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            placeholder="Pergunte algo para a Karla..."
            className="flex-1 bg-katch-cream-dark/50 border border-katch-sand rounded-xl px-3.5 py-2.5 text-xs text-katch-brown placeholder-katch-brown-soft/70 focus:outline-hidden focus:border-katch-gold focus:bg-white transition-all"
          />
          <button
            type="submit"
            disabled={!customMsg.trim()}
            className="w-10 h-10 rounded-xl bg-katch-gold hover:bg-katch-gold-hover disabled:opacity-40 text-katch-brown font-bold flex items-center justify-center transition-all tap-effect shrink-0 shadow-xs"
            aria-label="Enviar mensagem"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default KarlaHelpDrawer;
