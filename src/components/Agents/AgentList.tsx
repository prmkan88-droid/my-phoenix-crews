import React, { useState } from 'react';
import { Agent, SquadId } from '../../types';
import { 
  Users, 
  Search, 
  Filter, 
  UserPlus, 
  Activity, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface AgentListProps {
  agents: Agent[];
  selectedSquadId?: string;
  onSelectAgent: (agent: Agent) => void;
  onOpenAddAgent: (squadId?: SquadId) => void;
}

export const AgentList: React.FC<AgentListProps> = ({
  agents,
  selectedSquadId,
  onSelectAgent,
  onOpenAddAgent,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [squadFilter, setSquadFilter] = useState<string>(selectedSquadId || 'ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const squads: { id: string; label: string }[] = [
    { id: 'ALL', label: 'Все отряды' },
    { id: 'Mist-Squad', label: 'Mist-Squad' },
    { id: 'SHADOW', label: 'SHADOW' },
    { id: 'WATERFALL', label: 'WATERFALL' },
    { id: 'FORECAST', label: 'FORECAST' },
  ];

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.callsign.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesSquad = squadFilter === 'ALL' || agent.squad === squadFilter;
    const matchesStatus = statusFilter === 'ALL' || agent.status === statusFilter;

    return matchesSearch && matchesSquad && matchesStatus;
  });

  return (
    <div className="space-y-4">
      {/* Header & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <Users className="w-5 h-5 text-[#D4AF37]" />
            РЕЕСТР АГЕНТОВ ПРОМЕТЕЯ
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Список оперативных агентов • Мониторинг нейронагрузки и специализации
          </p>
        </div>

        <button
          onClick={() => {
            audioSynth.playTacticalChime('click');
            onOpenAddAgent(squadFilter !== 'ALL' ? (squadFilter as SquadId) : undefined);
          }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37] text-[#F5E6CC] text-xs font-mono font-semibold hover:border-[#FF6B35] hover:shadow-[0_0_20px_rgba(255,107,53,0.3)] transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4 text-[#FF6B35]" />
          <span>РЕКРУТИРОВАТЬ АГЕНТА</span>
        </button>
      </div>

      {/* Filters & Search Row */}
      <div className="monolith-card rounded-xl p-3 flex flex-col md:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative w-full md:flex-1">
          <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Поиск по имени, позывному, роли или навыкам..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] placeholder-[#7D7364] focus:outline-none focus:border-[#FF6B35]"
          />
        </div>

        {/* Squad Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <Filter className="w-3.5 h-3.5 text-[#7D7364] shrink-0" />
          {squads.map((sq) => (
            <button
              key={sq.id}
              onClick={() => setSquadFilter(sq.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                squadFilter === sq.id
                  ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC] font-semibold'
                  : 'bg-[#0E0304] border border-[#D4AF37]/15 text-[#A89F91] hover:text-[#E2D9C8]'
              }`}
            >
              {sq.label}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] focus:outline-none focus:border-[#FF6B35] w-full md:w-auto"
        >
          <option value="ALL">Все статусы</option>
          <option value="active">Активен</option>
          <option value="busy">В работе</option>
          <option value="idle">Ожидание</option>
        </select>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAgents.map((agent) => (
          <div
            key={agent.id}
            onClick={() => {
              audioSynth.playTacticalChime('click');
              onSelectAgent(agent);
            }}
            className="monolith-card rounded-xl p-4 flex flex-col justify-between hover:border-[#FF6B35]/60 hover:shadow-[0_0_25px_rgba(255,107,53,0.15)] transition-all duration-200 cursor-pointer group relative overflow-hidden"
          >
            <div>
              {/* Top info */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2A0508] to-[#120304] border border-[#D4AF37]/30 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shadow-[0_0_10px_rgba(212,175,55,0.15)]">
                    {agent.avatar || '🤖'}
                  </div>
                  <div>
                    <h3 className="font-cinzel font-bold text-sm text-[#F5E6CC] group-hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                      {agent.name}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF6B35]" />
                    </h3>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#D4AF37]/80">
                      <span>{agent.callsign}</span>
                      <span>•</span>
                      <span className="text-[#A89F91]">{agent.squad}</span>
                    </div>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                    agent.status === 'active'
                      ? 'border-[#4CAF50]/40 bg-[#4CAF50]/10 text-[#4CAF50]'
                      : agent.status === 'busy'
                      ? 'border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]'
                      : 'border-[#FFA500]/40 bg-[#FFA500]/10 text-[#FFA500]'
                  }`}
                >
                  {agent.status.toUpperCase()}
                </span>
              </div>

              {/* Role */}
              <p className="text-xs text-[#E2D9C8] font-medium mb-2.5">{agent.role}</p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1 mb-3.5">
                {agent.skills.slice(0, 3).map((sk, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-[#0E0304] border border-[#D4AF37]/15 text-[10px] font-mono text-[#A89F91]"
                  >
                    {sk}
                  </span>
                ))}
                {agent.skills.length > 3 && (
                  <span className="text-[10px] font-mono text-[#7D7364] self-center">
                    +{agent.skills.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* Neural Load & Performance Footer */}
            <div className="pt-3 border-t border-[#D4AF37]/10 text-xs font-mono">
              <div className="flex items-center justify-between text-[#7D7364] mb-1">
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#FF6B35]" /> Нейронагрузка
                </span>
                <span className="text-[#E2D9C8] font-semibold">{agent.performance.neuralLoad}%</span>
              </div>
              <div className="w-full bg-[#1A0507] h-1.5 rounded-full overflow-hidden border border-[#D4AF37]/15 mb-2">
                <div
                  className="h-full bg-gradient-to-r from-[#4CAF50] via-[#D4AF37] to-[#FF6B35] rounded-full"
                  style={{ width: `${agent.performance.neuralLoad}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#A89F91]">
                <span>КПД: <strong className="text-[#4CAF50]">{agent.performance.efficiency}%</strong></span>
                <span>Задач: <strong className="text-[#D4AF37]">{agent.performance.tasksSolved}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="monolith-card rounded-xl p-8 text-center text-xs font-mono text-[#7D7364]">
          Агенты по заданным критериям фильтрации не найдены.
        </div>
      )}
    </div>
  );
};
