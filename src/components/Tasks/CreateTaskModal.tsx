import React, { useState } from 'react';
import { Task, SquadId, Agent } from '../../types';
import { X, CheckSquare, Sparkles, Plus } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface CreateTaskModalProps {
  onClose: () => void;
  onCreateTask: (newTask: Omit<Task, 'id' | 'createdAt'>) => void;
  agents: Agent[];
  initialSquad?: string;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  onClose,
  onCreateTask,
  agents,
  initialSquad,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [squad, setSquad] = useState<SquadId>((initialSquad as SquadId) || 'Mist-Squad');
  const [assigneeId, setAssigneeId] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('high');
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
  );
  const [tags, setTags] = useState('');

  const squadAgents = agents.filter((a) => a.squad === squad);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const assignedAgent = agents.find((a) => a.id === assigneeId);

    audioSynth.playTacticalChime('success');
    onCreateTask({
      title: title.trim(),
      description: description.trim() || 'Оперативная директива Prometheus Infinity.',
      squad,
      assigneeId: assigneeId || undefined,
      assigneeName: assignedAgent ? assignedAgent.name : undefined,
      priority,
      status: 'pending',
      dueDate,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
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
          <CheckSquare className="w-5 h-5 text-[#FF6B35]" />
          <h2 className="font-cinzel text-lg font-bold text-[#F5E6CC]">
            ПОСТАНОВКА НОВОЙ ЗАДАЧИ
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs font-mono">
          <div>
            <label className="block text-[#A89F91] mb-1">НАЗВАНИЕ ЗАДАЧИ</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="например: Развернуть A2A v3 Broker"
              className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
            />
          </div>

          <div>
            <label className="block text-[#A89F91] mb-1">ОПИСАНИЕ И ТРЕБОВАНИЯ</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Детальный бриф для исполнителя..."
              className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#A89F91] mb-1">ТАКТИЧЕСКИЙ ОТРЯД</label>
              <select
                value={squad}
                onChange={(e) => {
                  setSquad(e.target.value as SquadId);
                  setAssigneeId('');
                }}
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              >
                <option value="Mist-Squad">Mist-Squad</option>
                <option value="SHADOW">SHADOW</option>
                <option value="WATERFALL">WATERFALL</option>
                <option value="FORECAST">FORECAST</option>
              </select>
            </div>

            <div>
              <label className="block text-[#A89F91] mb-1">ИСПОЛНИТЕЛЬ (АГЕНТ)</label>
              <select
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              >
                <option value="">Не назначен (В общий пул)</option>
                {squadAgents.map((ag) => (
                  <option key={ag.id} value={ag.id}>
                    {ag.avatar} {ag.name} ({ag.callsign})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[#A89F91] mb-1">ПРИОРИТЕТ</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task['priority'])}
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              >
                <option value="low">Низкий (Low)</option>
                <option value="medium">Средний (Medium)</option>
                <option value="high">Высокий (High)</option>
                <option value="critical">Критический (Critical 🔥)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#A89F91] mb-1">СРОК ВЫПОЛНЕНИЯ (ДЕДЛАЙН)</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#A89F91] mb-1">ТЕГИ (ЧЕРЕЗ ЗАПЯТУЮ)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Security, Cloud, A2A, Backend"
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
              <span>СОЗДАТЬ ЗАДАЧУ</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
