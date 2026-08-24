import React, { useState } from 'react';
import { Task, TaskStatus, Agent, SquadId } from '../../types';
import { 
  CheckSquare, 
  Plus, 
  Search, 
  Filter, 
  Flame, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  BrainCircuit, 
  Trash2, 
  UserCheck, 
  UserPlus, 
  X, 
  Check 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface KanbanBoardProps {
  tasks: Task[];
  agents: Agent[];
  onUpdateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
  onOpenCreateTask: (squadId?: string) => void;
  onAISolveTask: (task: Task) => void;
  onAssignTask?: (taskId: string, agentId: string) => Promise<void>;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  agents,
  onUpdateTaskStatus,
  onDeleteTask,
  onOpenCreateTask,
  onAISolveTask,
  onAssignTask,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [squadFilter, setSquadFilter] = useState<string>('ALL');
  const [assigningTaskId, setAssigningTaskId] = useState<string | null>(null);

  const columns: { id: TaskStatus; title: string; subtitle: string; color: string }[] = [
    { id: 'pending', title: 'ОЖИДАНИЕ', subtitle: 'Бэклог директив', color: '#D4AF37' },
    { id: 'in_progress', title: 'В РАБОТЕ', subtitle: 'Активное исполнение', color: '#FF6B35' },
    { id: 'review', title: 'АУДИТ / РЕВЬЮ', subtitle: 'Проверка A2A протокола', color: '#E2C372' },
    { id: 'completed', title: 'ЗАВЕРШЕНО', subtitle: 'Архив выполненных задач', color: '#4CAF50' },
  ];

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.tags && t.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())));

    const matchesSquad = squadFilter === 'ALL' || t.squad === squadFilter;

    return matchesSearch && matchesSquad;
  });

  const getNextStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'pending') return 'in_progress';
    if (current === 'in_progress') return 'review';
    if (current === 'review') return 'completed';
    return null;
  };

  const getPrevStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'completed') return 'review';
    if (current === 'review') return 'in_progress';
    if (current === 'in_progress') return 'pending';
    return null;
  };

  const selectedTaskForAssignment = tasks.find((t) => t.id === assigningTaskId);

  const handleSelectAgent = async (agentId: string) => {
    if (!assigningTaskId) return;
    audioSynth.playTacticalChime('success');
    if (onAssignTask) {
      await onAssignTask(assigningTaskId, agentId);
    }
    setAssigningTaskId(null);
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-[#D4AF37]" />
            КАНБАН-ДОСКА ДИРЕКТИВ И ЗАДАЧ
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Ручное и автоматическое распределение задач между агентами отрядов
          </p>
        </div>

        <button
          onClick={() => {
            audioSynth.playTacticalChime('click');
            onOpenCreateTask(squadFilter !== 'ALL' ? squadFilter : undefined);
          }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37] text-[#F5E6CC] text-xs font-mono font-semibold hover:border-[#FF6B35] hover:shadow-[0_0_20px_rgba(255,107,53,0.3)] transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#FF6B35]" />
          <span>ПОСТАВИТЬ ЗАДАЧУ</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="monolith-card rounded-xl p-3 flex flex-col md:flex-row items-center gap-3">
        <div className="relative w-full md:flex-1">
          <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Поиск по задачам, описанию, тегам..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] placeholder-[#7D7364] focus:outline-none focus:border-[#FF6B35]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          <Filter className="w-3.5 h-3.5 text-[#7D7364] shrink-0" />
          {['ALL', 'Mist-Squad', 'SHADOW', 'WATERFALL', 'FORECAST'].map((sq) => (
            <button
              key={sq}
              onClick={() => setSquadFilter(sq)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                squadFilter === sq
                  ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC] font-semibold'
                  : 'bg-[#0E0304] border border-[#D4AF37]/15 text-[#A89F91] hover:text-[#E2D9C8]'
              }`}
            >
              {sq === 'ALL' ? 'Все отряды' : sq}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
        {columns.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className="monolith-card rounded-xl p-3.5 flex flex-col min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D4AF37]/15">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: col.color }}
                    />
                    <h3 className="font-cinzel font-bold text-xs sm:text-sm text-[#F5E6CC]">
                      {col.title}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#7D7364] block mt-0.5">
                    {col.subtitle}
                  </span>
                </div>

                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#0E0304] border border-[#D4AF37]/20 text-[#D4AF37]">
                  {colTasks.length}
                </span>
              </div>

              {/* Tasks List */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[620px] pr-1">
                {colTasks.map((task) => {
                  const assignee = agents.find((a) => a.id === task.assigneeId);
                  const next = getNextStatus(task.status);
                  const prev = getPrevStatus(task.status);

                  return (
                    <div
                      key={task.id}
                      className="p-3.5 rounded-xl bg-[#0E0304] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-200 shadow-md group relative flex flex-col justify-between"
                    >
                      <div>
                        {/* Task Priority & Squad tags */}
                        <div className="flex items-center justify-between gap-1.5 mb-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1A0507] border border-[#D4AF37]/30 text-[#D4AF37]">
                            {task.squad}
                          </span>

                          <span
                            className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${
                              task.priority === 'critical'
                                ? 'border-[#FF6B35] bg-[#FF6B35]/20 text-[#FF6B35] font-bold'
                                : task.priority === 'high'
                                ? 'border-[#FFA500]/50 bg-[#FFA500]/10 text-[#FFA500]'
                                : 'border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]'
                            }`}
                          >
                            {task.priority === 'critical' && '🔥 '}
                            {task.priority}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="font-medium text-xs sm:text-sm text-[#F5E6CC] mb-1.5 line-clamp-2">
                          {task.title}
                        </h4>

                        {/* Description */}
                        <p className="text-[11px] text-[#A89F91] line-clamp-3 mb-3 leading-relaxed">
                          {task.description}
                        </p>

                        {/* Tags */}
                        {task.tags && task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {task.tags.map((tg, i) => (
                              <span
                                key={i}
                                className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#140406] text-[#7D7364] border border-[#2A0508]"
                              >
                                #{tg}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        {/* Assignee & Manual Assignment trigger */}
                        <div className="pt-2.5 border-t border-[#D4AF37]/10 flex items-center justify-between text-[11px] font-mono mb-2.5">
                          <button
                            onClick={() => {
                              audioSynth.playTacticalChime('click');
                              setAssigningTaskId(task.id);
                            }}
                            className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#140406] border border-[#D4AF37]/30 hover:border-[#FF6B35] text-[#E2D9C8] transition-all text-left cursor-pointer group/assign"
                            title="Назначить или сменить исполнителя"
                          >
                            <span className="text-sm">{assignee ? assignee.avatar : '👤'}</span>
                            <span className="text-[#E2D9C8] group-hover/assign:text-[#FF6B35] truncate max-w-[90px]">
                              {task.assigneeName || (assignee ? assignee.name : 'Назначить')}
                            </span>
                            <UserPlus className="w-3 h-3 text-[#D4AF37] group-hover/assign:text-[#FF6B35]" />
                          </button>

                          <div className="flex items-center gap-1 text-[#7D7364]">
                            <Clock className="w-3 h-3 text-[#D4AF37]" />
                            <span>{task.dueDate}</span>
                          </div>
                        </div>

                        {/* Action buttons bar */}
                        <div className="flex items-center justify-between gap-1 pt-1">
                          {/* Left promote */}
                          {prev ? (
                            <button
                              onClick={() => {
                                audioSynth.playTacticalChime('click');
                                onUpdateTaskStatus(task.id, prev);
                              }}
                              className="p-1 rounded bg-[#140406] border border-[#D4AF37]/20 text-[#A89F91] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
                              title="Вернуть на шаг назад"
                            >
                              <ArrowLeft className="w-3 h-3" />
                            </button>
                          ) : (
                            <div className="w-5" />
                          )}

                          {/* AI Quick Solve */}
                          <button
                            onClick={() => onAISolveTask(task)}
                            className="px-2 py-1 rounded bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#FF6B35]/40 text-[10px] font-mono text-[#FF6B35] hover:border-[#FF6B35] hover:shadow-[0_0_10px_rgba(255,107,53,0.3)] transition-all flex items-center gap-1 cursor-pointer"
                            title="Автоматический анализ и план решения через Gemini"
                          >
                            <BrainCircuit className="w-3 h-3" />
                            <span>AI ПЛАН</span>
                          </button>

                          {/* Right promote */}
                          {next ? (
                            <button
                              onClick={() => {
                                audioSynth.playTacticalChime('click');
                                onUpdateTaskStatus(task.id, next);
                              }}
                              className="p-1 rounded bg-[#140406] border border-[#D4AF37]/20 text-[#A89F91] hover:text-[#4CAF50] hover:border-[#4CAF50] transition-all cursor-pointer"
                              title="Перевести на следующий этап"
                            >
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                audioSynth.playTacticalChime('alert');
                                onDeleteTask(task.id);
                              }}
                              className="p-1 rounded bg-[#140406] border border-[#FF6B35]/20 text-[#7D7364] hover:text-[#FF6B35] hover:border-[#FF6B35] transition-all cursor-pointer"
                              title="Удалить задачу"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {colTasks.length === 0 && (
                  <div className="py-8 text-center text-xs font-mono text-[#7D7364] border border-dashed border-[#D4AF37]/10 rounded-xl">
                    Нет задач в этой колонке
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Task Assignment Modal */}
      {assigningTaskId && selectedTaskForAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="monolith-card rounded-2xl w-full max-w-lg border border-[#D4AF37]/40 p-5 text-[#E2D9C8] relative shadow-[0_0_50px_rgba(0,0,0,0.9)] max-h-[85vh] flex flex-col">
            <div className="flex items-start justify-between pb-3 mb-3 border-b border-[#D4AF37]/20">
              <div>
                <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC] flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#FF6B35]" />
                  НАЗНАЧИТЬ ИСПОЛНИТЕЛЯ
                </h3>
                <p className="text-xs text-[#D4AF37]/80 mt-0.5 line-clamp-1 font-mono">
                  Задача: «{selectedTaskForAssignment.title}» ({selectedTaskForAssignment.squad})
                </p>
              </div>

              <button
                onClick={() => setAssigningTaskId(null)}
                className="p-1 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List of Agents */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {agents.map((ag) => {
                const isCurrentAssignee = selectedTaskForAssignment.assigneeId === ag.id;
                const isMatchingSquad = ag.squad === selectedTaskForAssignment.squad;

                return (
                  <div
                    key={ag.id}
                    onClick={() => handleSelectAgent(ag.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isCurrentAssignee
                        ? 'bg-[#2A0508] border-[#4CAF50] text-[#F5E6CC]'
                        : isMatchingSquad
                        ? 'bg-[#0E0304] border-[#D4AF37]/40 hover:border-[#FF6B35] hover:bg-[#1A0507]'
                        : 'bg-[#0A0203] border-[#D4AF37]/15 opacity-80 hover:opacity-100 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#140406] border border-[#D4AF37]/30 flex items-center justify-center text-xl">
                        {ag.avatar || '🤖'}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-xs sm:text-sm text-[#F5E6CC]">{ag.name}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37]">
                            {ag.callsign}
                          </span>
                        </div>

                        <p className="text-[11px] font-mono text-[#A89F91]">
                          {ag.squad} • {ag.role}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-[#7D7364]">
                          <span>Эфф: <strong className="text-[#4CAF50]">{ag.performance?.efficiency || 95}%</strong></span>
                          <span>•</span>
                          <span>Нагрузка: <strong className="text-[#FF6B35]">{ag.performance?.neuralLoad || 20}%</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isCurrentAssignee && (
                        <span className="px-2 py-0.5 rounded bg-[#4CAF50]/20 border border-[#4CAF50] text-[#4CAF50] text-[10px] font-mono flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          НАЗНАЧЕН
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 mt-3 border-t border-[#D4AF37]/20 flex justify-end">
              <button
                onClick={() => setAssigningTaskId(null)}
                className="px-4 py-1.5 rounded-lg border border-[#D4AF37]/30 text-xs font-mono text-[#A89F91] hover:text-[#E2D9C8]"
              >
                ОТМЕНА
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
