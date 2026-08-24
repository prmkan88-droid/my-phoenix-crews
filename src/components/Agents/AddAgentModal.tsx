import React, { useState } from 'react';
import { Agent, SquadId } from '../../types';
import { X, Plus, Sparkles, UserPlus } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface AddAgentModalProps {
  onClose: () => void;
  onAddAgent: (newAgent: Omit<Agent, 'id'>) => void;
  initialSquad?: SquadId;
}

export const AddAgentModal: React.FC<AddAgentModalProps> = ({
  onClose,
  onAddAgent,
  initialSquad = 'Mist-Squad',
}) => {
  const [name, setName] = useState('');
  const [callsign, setCallsign] = useState('');
  const [squad, setSquad] = useState<SquadId>(initialSquad);
  const [role, setRole] = useState('');
  const [skills, setSkills] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('🤖');

  const avatarsList = ['🤖', '🦅', '🛡️', '📜', '🥷', '👁️', '⚡', '👑', '🔮', '⚔️', '🛰️', '🔥'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !callsign.trim() || !role.trim()) return;

    audioSynth.playTacticalChime('success');
    onAddAgent({
      name: name.trim(),
      callsign: callsign.trim().toUpperCase(),
      squad,
      role: role.trim(),
      status: 'active',
      avatar,
      bio: bio.trim() || 'Оперативный AI-агент Проекта Прометей.',
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean).length > 0
        ? skills.split(',').map((s) => s.trim()).filter(Boolean)
        : ['A2A Протокол', 'Нейроанализ'],
      performance: {
        efficiency: 95,
        responseTimeMs: 180,
        tasksSolved: 0,
        neuralLoad: 20,
      },
      memory: {
        redisSession: `session:${squad.toLowerCase()}:${callsign.toLowerCase()}`,
        firestoreWorking: `memory_active/${callsign.toLowerCase()}`,
        chromaVector: `vectors_${squad.toLowerCase()}_v2`,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/80 backdrop-blur-md overflow-y-auto">
      <div className="monolith-card rounded-2xl w-full max-w-lg border border-[#D4AF37]/40 p-5 sm:p-6 text-[#E2D9C8] relative shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <UserPlus className="w-5 h-5 text-[#FF6B35]" />
          <h2 className="font-cinzel text-lg font-bold text-[#F5E6CC]">
            РЕКРУТИРОВАНИЕ НОВОГО АГЕНТА
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs font-mono">
          {/* Avatar selection */}
          <div>
            <label className="block text-[#A89F91] mb-1">АВАТАР / ЭМБЛЕМА</label>
            <div className="flex items-center gap-1.5 flex-wrap">
              {avatarsList.map((av) => (
                <button
                  type="button"
                  key={av}
                  onClick={() => setAvatar(av)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg border transition-all cursor-pointer ${
                    avatar === av
                      ? 'border-[#FF6B35] bg-[#2A0508] scale-110 shadow-[0_0_10px_rgba(255,107,53,0.5)]'
                      : 'border-[#D4AF37]/20 bg-[#0E0304] hover:border-[#D4AF37]/50'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#A89F91] mb-1">ИМЯ АГЕНТА</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="например: Sentinel-9"
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              />
            </div>

            <div>
              <label className="block text-[#A89F91] mb-1">ПОЗЫВНОЙ (CALLSIGN)</label>
              <input
                type="text"
                required
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
                placeholder="например: SNTL"
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] uppercase focus:outline-none focus:border-[#FF6B35]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#A89F91] mb-1">ТАКТИЧЕСКИЙ ОТРЯД</label>
              <select
                value={squad}
                onChange={(e) => setSquad(e.target.value as SquadId)}
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              >
                <option value="Mist-Squad">Mist-Squad (Лидер: Phoenix)</option>
                <option value="SHADOW">SHADOW (Кибербезопасность)</option>
                <option value="WATERFALL">WATERFALL (Стратегия & Архитектура)</option>
                <option value="FORECAST">FORECAST (Предиктивная аналитика)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#A89F91] mb-1">РОЛЬ / ДОЛЖНОСТЬ</label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="например: Офицер безопасности"
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#A89F91] mb-1">НАВЫКИ (ЧЕРЕЗ ЗАПЯТУЮ)</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="A2A шифрование, Аудит кода, Стресс-тест"
              className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
            />
          </div>

          <div>
            <label className="block text-[#A89F91] mb-1">БИОГРАФИЯ И НАЗНАЧЕНИЕ</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Краткое описание функциональных обязанностей..."
              className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#D4AF37]/25 text-[#A89F91] hover:text-[#E2D9C8] transition-all cursor-pointer"
            >
              ОТМЕНА
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37] text-[#F5E6CC] font-semibold hover:border-[#FF6B35] hover:shadow-[0_0_20px_rgba(255,107,53,0.3)] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#FF6B35]" />
              <span>ДОБАВИТЬ В ОТРЯД</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
