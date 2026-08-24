import React, { useState, useEffect, useRef } from 'react';
import { GoogleChatMessage, SquadId } from '../../types';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  Layers, 
  BrainCircuit, 
  Loader2, 
  Radio, 
  Flame, 
  Check, 
  Hash, 
  CornerDownLeft, 
  HardDrive 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface GoogleChatViewProps {
  messages: GoogleChatMessage[];
  onSendMessage: (text: string, channel: string, squad: SquadId) => Promise<void>;
  onCreateSkillFromChat: (chatContext: string, skillName: string, targetSquad: SquadId) => Promise<void>;
}

export const GoogleChatView: React.FC<GoogleChatViewProps> = ({
  messages,
  onSendMessage,
  onCreateSkillFromChat,
}) => {
  const [inputText, setInputText] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('spaces/prometheus-hq');
  const [targetSquad, setTargetSquad] = useState<SquadId>('Mist-Squad');
  const [isSending, setIsSending] = useState(false);
  const [isCreatingSkill, setIsCreatingSkill] = useState(false);
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [customSkillName, setCustomSkillName] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const channels = [
    { id: 'spaces/prometheus-hq', name: 'general-command', squad: 'Mist-Squad' as SquadId, desc: 'Главный канал координации' },
    { id: 'spaces/mist-squad', name: 'mist-squad-intel', squad: 'Mist-Squad' as SquadId, desc: 'Исследования и мониторинг' },
    { id: 'spaces/shadow-security', name: 'shadow-red-team', squad: 'SHADOW' as SquadId, desc: 'A2A безопасность и защита' },
    { id: 'spaces/forecast-analytics', name: 'forecast-trends', squad: 'FORECAST' as SquadId, desc: 'Предиктивная аналитика' },
    { id: 'spaces/waterfall-ops', name: 'waterfall-strategy', squad: 'WATERFALL' as SquadId, desc: 'Стратегические сценарии' },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isSending) return;

    const text = inputText.trim();
    setInputText('');
    setIsSending(true);
    audioSynth.playTacticalChime('click');

    try {
      await onSendMessage(text, selectedChannel, targetSquad);
      audioSynth.playTacticalChime('success');
    } catch (err) {
      console.error('Failed to send chat message:', err);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsSending(false);
    }
  };

  const handleTriggerCreateSkill = async () => {
    // Gather recent context from chat
    const context = messages
      .slice(-6)
      .map((m) => `${m.senderName}: ${m.content}`)
      .join('\n');

    setIsCreatingSkill(true);
    audioSynth.playTacticalChime('click');

    try {
      const name = customSkillName || `Навык из диалога ${selectedChannel.split('/')[1]}`;
      await onCreateSkillFromChat(context, name, targetSquad);
      audioSynth.playTacticalChime('success');
      setSkillModalOpen(false);
      setCustomSkillName('');
    } catch (err) {
      console.error('Failed to create skill from chat:', err);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsCreatingSkill(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#4CAF50]" />
            ЗАЩИЩЕННЫЙ КАНАЛ GOOGLE CHAT
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Прямая связь с тактическим ядром Оркестратора и генерация RAG-навыков на лету
          </p>
        </div>

        {/* Create Skill Master Action Button */}
        <button
          onClick={() => {
            audioSynth.playTacticalChime('click');
            setSkillModalOpen(true);
          }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#2A0508] via-[#1F0407] to-[#120304] border border-[#FF6B35] text-[#FF6B35] text-xs font-mono font-semibold hover:shadow-[0_0_20px_rgba(255,107,53,0.4)] transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <BrainCircuit className="w-4 h-4 text-[#FF6B35] animate-pulse" />
          <span>СОЗДАТЬ НАВЫК ДЛЯ ОРКЕСТРАТОРА</span>
        </button>
      </div>

      {/* Main Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[650px]">
        {/* Left: Channels List */}
        <div className="monolith-card rounded-xl p-3 flex flex-col justify-between border border-[#D4AF37]/20">
          <div>
            <span className="text-[10px] font-mono text-[#7D7364] uppercase block mb-2 px-2">
              ПРОСТРАНСТВА GOOGLE CHAT
            </span>

            <div className="space-y-1">
              {channels.map((ch) => {
                const isActive = selectedChannel === ch.id;
                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setSelectedChannel(ch.id);
                      setTargetSquad(ch.squad);
                    }}
                    className={`w-full p-2.5 rounded-lg text-left transition-all flex items-start gap-2.5 cursor-pointer ${
                      isActive
                        ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC]'
                        : 'bg-[#0E0304] border border-transparent text-[#A89F91] hover:text-[#E2D9C8] hover:bg-[#140406]'
                    }`}
                  >
                    <Hash className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-mono font-semibold">{ch.name}</div>
                      <div className="text-[10px] text-[#7D7364] leading-tight mt-0.5">{ch.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/15 text-[10px] font-mono text-[#7D7364]">
            <div className="flex items-center gap-1.5 text-[#4CAF50] mb-1">
              <Radio className="w-3 h-3 animate-pulse" />
              <span>G-WORKSPACE LIVE BRIDGE</span>
            </div>
            <span>Шифрование: End-to-End A2A</span>
          </div>
        </div>

        {/* Right: Message Stream */}
        <div className="lg:col-span-3 monolith-card rounded-xl flex flex-col border border-[#D4AF37]/25 overflow-hidden">
          {/* Channel Header */}
          <div className="p-3 border-b border-[#D4AF37]/20 bg-[#0E0304] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-[#FF6B35]" />
              <span className="font-mono text-xs font-bold text-[#F5E6CC]">
                {channels.find((c) => c.id === selectedChannel)?.name}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37]">
                Отряд: {targetSquad}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#4CAF50] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50] animate-pulse" />
                ORCHESTRATOR CONNECTED
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#060203]">
            {messages.map((msg) => {
              const isOrchestrator = msg.role === 'orchestrator' || msg.sender === 'orchestrator';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 items-start ${
                    isOrchestrator ? 'bg-[#140406]/80 p-3 rounded-xl border border-[#D4AF37]/20' : 'p-2'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                      isOrchestrator
                        ? 'bg-gradient-to-br from-[#2A0508] to-[#120304] border border-[#FF6B35]/50 text-[#FF6B35]'
                        : 'bg-[#1E110A] border border-[#D4AF37]/30 text-[#D4AF37]'
                    }`}
                  >
                    {isOrchestrator ? <Flame className="w-4 h-4 text-[#FF6B35]" /> : <User className="w-4 h-4" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-mono font-bold ${
                          isOrchestrator ? 'text-[#FF6B35]' : 'text-[#F5E6CC]'
                        }`}
                      >
                        {msg.senderName || msg.sender}
                      </span>
                      <span className="text-[10px] font-mono text-[#7D7364]">{msg.timestamp}</span>
                    </div>

                    <p className="text-xs text-[#E2D9C8] leading-relaxed whitespace-pre-wrap font-sans">
                      {msg.content || msg.text}
                    </p>
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF6B35] p-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Оркестратор формулирует тактический ответ...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSend} className="p-3 border-t border-[#D4AF37]/20 bg-[#0E0304] flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Напишите директиву или вопрос для тактического ядра Прометея..."
              className="flex-1 px-3 py-2 rounded-lg bg-[#060203] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] placeholder-[#7D7364] focus:outline-none focus:border-[#FF6B35]"
            />
            <button
              type="submit"
              disabled={isSending || !inputText.trim()}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37] text-xs font-mono text-[#F5E6CC] hover:border-[#FF6B35] disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-[#FF6B35]" />
              <span>ОТПРАВИТЬ</span>
            </button>
          </form>
        </div>
      </div>

      {/* Modal: Transform Chat into RAG Skill */}
      {skillModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="monolith-card rounded-2xl w-full max-w-lg border border-[#D4AF37]/40 p-5 text-[#E2D9C8] relative shadow-[0_0_50px_rgba(0,0,0,0.9)] max-h-[85vh] overflow-y-auto">
            <h3 className="font-cinzel text-sm sm:text-base font-bold text-[#F5E6CC] mb-2 flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-[#FF6B35]" />
              СИНТЕЗ RAG-НАВЫКА ИЗ ДИАЛОГА GOOGLE CHAT
            </h3>
            <p className="text-xs text-[#A89F91] mb-4 font-sans">
              Оркестратор извлечет операционные правила из последних сообщений чата, сгенерирует TypeScript модуль и синхронизирует его с GDisc.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-mono text-[#7D7364] block mb-1">НАЗВАНИЕ НАВЫКА</label>
                <input
                  type="text"
                  value={customSkillName}
                  onChange={(e) => setCustomSkillName(e.target.value)}
                  placeholder="например: Auto Threat Remediation Flow"
                  className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-[#7D7364] block mb-1">ЗАКРЕПИТЬ ЗА ОТРЯДОМ</label>
                <select
                  value={targetSquad}
                  onChange={(e) => setTargetSquad(e.target.value as SquadId)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                >
                  <option value="Mist-Squad">Mist-Squad (Разведка и RAG)</option>
                  <option value="SHADOW">SHADOW (Кибербезопасность)</option>
                  <option value="WATERFALL">WATERFALL (Сценарный менеджмент)</option>
                  <option value="FORECAST">FORECAST (Тренды и аналитика)</option>
                </select>
              </div>

              <div className="p-3 rounded-lg bg-[#060203] border border-[#D4AF37]/20 text-[11px] font-mono text-[#A89F91]">
                <div className="flex items-center gap-1.5 text-[#4CAF50] mb-1">
                  <HardDrive className="w-3.5 h-3.5" />
                  <span>ПУТЬ В GDISC VAULT:</span>
                </div>
                <code>GDisc://Prometheus/Vault/ChatSkills/{targetSquad}/...</code>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#D4AF37]/20 flex items-center justify-end gap-2">
              <button
                onClick={() => setSkillModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-[#D4AF37]/30 text-xs font-mono text-[#A89F91] hover:text-[#E2D9C8]"
              >
                ОТМЕНА
              </button>
              <button
                onClick={handleTriggerCreateSkill}
                disabled={isCreatingSkill}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#FF6B35] text-xs font-mono text-[#FF6B35] hover:bg-[#FF6B35]/20 font-semibold flex items-center gap-1.5"
              >
                {isCreatingSkill ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>СГЕНЕРИРОВАТЬ И СОХРАНИТЬ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
