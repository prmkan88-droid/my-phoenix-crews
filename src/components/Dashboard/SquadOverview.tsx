import React from 'react';
import { Squad, Agent } from '../../types';
import { Shield, Flame, Activity, Users, Target, ArrowRight } from 'lucide-react';

interface SquadOverviewProps {
  squads: Squad[];
  agents: Agent[];
  onSelectSquad: (squadId: string) => void;
  onOpenCreateTask: (squadId: string) => void;
}

export const SquadOverview: React.FC<SquadOverviewProps> = ({
  squads,
  agents,
  onSelectSquad,
  onOpenCreateTask,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#D4AF37]" />
            ОБЗОР ТАКТИЧЕСКИХ ОТРЯДОВ
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Боевые крылья Проекта Прометей • Статус готовности и телеметрия
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {squads.map((squad) => {
          const squadAgents = agents.filter((a) => a.squad === squad.id);
          const activeCount = squadAgents.filter((a) => a.status === 'active').length;

          return (
            <div
              key={squad.id}
              className="monolith-card rounded-xl p-4.5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group"
            >
              {/* Top ambient color strip */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${squad.color || '#D4AF37'}, transparent)`,
                }}
              />

              <div>
                {/* Squad Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl p-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/20 flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.1)]">
                      {squad.emblem || '🛡️'}
                    </span>
                    <div>
                      <h3 className="font-cinzel font-bold text-base text-[#F2ECE1] group-hover:text-[#D4AF37] transition-colors">
                        {squad.name}
                      </h3>
                      <p className="text-[11px] font-mono text-[#D4AF37]/80">
                        {squad.russianName}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                      squad.status === 'active'
                        ? 'border-[#4CAF50]/40 bg-[#4CAF50]/10 text-[#4CAF50]'
                        : 'border-[#FFA500]/40 bg-[#FFA500]/10 text-[#FFA500]'
                    }`}
                  >
                    {squad.status === 'active' ? 'АКТИВЕН' : 'ФОРМИРОВАНИЕ'}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-[#A89F91] mb-3.5 line-clamp-2 leading-relaxed">
                  {squad.description}
                </p>

                {/* Leader Info */}
                <div className="px-3 py-2 rounded-lg bg-[#0E0304]/80 border border-[#D4AF37]/15 mb-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-3.5 h-3.5 text-[#FF6B35]" />
                    <div>
                      <div className="text-[10px] font-mono text-[#7D7364]">ЛИДЕР ОТРЯДА</div>
                      <div className="text-xs font-medium text-[#E2D9C8] font-cinzel">{squad.leader}</div>
                    </div>
                  </div>
                </div>

                {/* Assigned Agents Avatars */}
                <div className="mb-3.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A89F91] mb-1.5">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#D4AF37]" /> Агенты ({squadAgents.length})
                    </span>
                    <span className="text-[#4CAF50]">{activeCount} активны</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {squadAgents.map((ag) => (
                      <span
                        key={ag.id}
                        title={`${ag.name} (${ag.role})`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1A0507] border border-[#D4AF37]/20 text-[11px] font-mono text-[#E2D9C8]"
                      >
                        <span>{ag.avatar}</span>
                        <span className="text-[10px]">{ag.name.split(' ')[0]}</span>
                      </span>
                    ))}
                    {squadAgents.length === 0 && (
                      <span className="text-xs text-[#7D7364] italic">Набор в отряд...</span>
                    )}
                  </div>
                </div>

                {/* Metrics Section */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#D4AF37]/10 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-[#7D7364] block">ЗАДАЧИ:</span>
                    <span className="text-sm font-bold text-[#E2D9C8]">
                      {squad.metrics.tasksCompleted} вып.
                    </span>
                  </div>
                  <div>
                    {squad.id === 'SHADOW' && (
                      <>
                        <span className="text-[10px] text-[#7D7364] block">УГРОЗЫ:</span>
                        <span className="text-sm font-bold text-[#FF6B35]">
                          {squad.metrics.threatsNeutralized}/{squad.metrics.threatsDetected}
                        </span>
                      </>
                    )}
                    {squad.id === 'FORECAST' && (
                      <>
                        <span className="text-[10px] text-[#7D7364] block">ТОЧНОСТЬ:</span>
                        <span className="text-sm font-bold text-[#4CAF50]">
                          {squad.metrics.forecastAccuracy}%
                        </span>
                      </>
                    )}
                    {squad.id === 'WATERFALL' && (
                      <>
                        <span className="text-[10px] text-[#7D7364] block">СТРАТЕГИИ:</span>
                        <span className="text-sm font-bold text-[#D4AF37]">
                          {squad.metrics.strategiesDeveloped}
                        </span>
                      </>
                    )}
                    {squad.id === 'Mist-Squad' && (
                      <>
                        <span className="text-[10px] text-[#7D7364] block">ПОКРЫТИЕ:</span>
                        <span className="text-sm font-bold text-[#D4AF37]">
                          {squad.metrics.monitoringCoverage}%
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-[#D4AF37]/10 flex items-center gap-2">
                <button
                  onClick={() => onSelectSquad(squad.id)}
                  className="flex-1 py-1.5 px-2 rounded-lg border border-[#D4AF37]/25 bg-[#0E0304] text-[11px] font-mono text-[#D4AF37] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>АГЕНТЫ</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  onClick={() => onOpenCreateTask(squad.id)}
                  className="py-1.5 px-2.5 rounded-lg border border-[#FF6B35]/40 bg-[#2A0508]/60 text-[11px] font-mono text-[#FF6B35] hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] transition-all flex items-center justify-center gap-1 cursor-pointer"
                  title="Создать задачу для отряда"
                >
                  <Target className="w-3 h-3" />
                  <span>ЗАДАЧА</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
