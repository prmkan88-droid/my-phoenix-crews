import React, { useState } from 'react';
import { Agent, Task, SquadId } from '../../types';
import { 
  X, 
  Flame, 
  Cpu, 
  Database, 
  Activity, 
  CheckCircle2, 
  Send, 
  Loader2, 
  BrainCircuit, 
  ShieldCheck, 
  Edit3, 
  Save, 
  Wrench, 
  Server, 
  Plus, 
  Trash2, 
  Award, 
  Clock 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface AgentModalProps {
  agent: Agent | null;
  tasks: Task[];
  onClose: () => void;
  onExecuteDirective?: (agent: Agent, directive: string) => Promise<string>;
  onUpdateAgent?: (updatedAgent: Agent) => void;
}

export const AgentModal: React.FC<AgentModalProps> = ({
  agent,
  tasks,
  onClose,
  onExecuteDirective,
  onUpdateAgent,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Edit form state
  const [editName, setEditName] = useState(agent?.name || '');
  const [editCallsign, setEditCallsign] = useState(agent?.callsign || '');
  const [editRole, setEditRole] = useState(agent?.role || '');
  const [editStatus, setEditStatus] = useState<Agent['status']>(agent?.status || 'active');
  const [editSquad, setEditSquad] = useState<SquadId>(agent?.squad || 'Mist-Squad');
  const [editBio, setEditBio] = useState(agent?.bio || '');
  const [editExp, setEditExp] = useState(agent?.experienceLevel || 50);
  const [skillsList, setSkillsList] = useState<string[]>(agent?.skills || []);
  const [equipmentList, setEquipmentList] = useState<string[]>(agent?.equipment || ['Терминал связи Прометей']);
  const [resourcesList, setResourcesList] = useState<string[]>(agent?.resources || ['Кэш L1 сессий']);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [newEquipmentInput, setNewEquipmentInput] = useState('');
  const [newResourceInput, setNewResourceInput] = useState('');

  // Directive state
  const [directive, setDirective] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);

  if (!agent) return null;

  const agentTasks = tasks.filter((t) => t.assigneeId === agent.id);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      const payload = {
        name: editName,
        callsign: editCallsign,
        role: editRole,
        status: editStatus,
        squad: editSquad,
        bio: editBio,
        experienceLevel: editExp,
        skills: skillsList,
        equipment: equipmentList,
        resources: resourcesList,
      };

      const res = await fetch(`/api/agents/${agent.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const updated = await res.json();
        if (onUpdateAgent) onUpdateAgent(updated);
        setIsEditing(false);
        audioSynth.playTacticalChime('success');
      }
    } catch (e) {
      console.error('Failed to save agent profile:', e);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendDirective = async () => {
    if (!directive.trim() || !onExecuteDirective) return;
    setIsExecuting(true);
    setExecutionOutput(null);
    audioSynth.playTacticalChime('click');

    try {
      const result = await onExecuteDirective(agent, directive);
      setExecutionOutput(result);
      audioSynth.playTacticalChime('success');
    } catch (e: any) {
      setExecutionOutput(`Ошибка исполнения: ${e.message || 'Сбой связи с агентом'}`);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsExecuting(false);
    }
  };

  const addSkill = () => {
    if (newSkillInput.trim() && !skillsList.includes(newSkillInput.trim())) {
      setSkillsList([...skillsList, newSkillInput.trim()]);
      setNewSkillInput('');
    }
  };

  const removeSkill = (index: number) => {
    setSkillsList(skillsList.filter((_, i) => i !== index));
  };

  const addEquipment = () => {
    if (newEquipmentInput.trim() && !equipmentList.includes(newEquipmentInput.trim())) {
      setEquipmentList([...equipmentList, newEquipmentInput.trim()]);
      setNewEquipmentInput('');
    }
  };

  const removeEquipment = (index: number) => {
    setEquipmentList(equipmentList.filter((_, i) => i !== index));
  };

  const addResource = () => {
    if (newResourceInput.trim() && !resourcesList.includes(newResourceInput.trim())) {
      setResourcesList([...resourcesList, newResourceInput.trim()]);
      setNewResourceInput('');
    }
  };

  const removeResource = (index: number) => {
    setResourcesList(resourcesList.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/85 backdrop-blur-md overflow-y-auto">
      <div className="monolith-card rounded-2xl w-full max-w-3xl border border-[#D4AF37]/40 p-5 sm:p-6 text-[#E2D9C8] relative shadow-[0_0_60px_rgba(0,0,0,0.95)] max-h-[92vh] overflow-y-auto">
        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all text-xs font-mono flex items-center gap-1.5 cursor-pointer"
              title="Редактировать профиль агента"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>РЕДАКТИРОВАТЬ</span>
            </button>
          ) : (
            <button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#4CAF50] text-[#4CAF50] hover:bg-[#4CAF50]/20 transition-all text-xs font-mono flex items-center gap-1.5 cursor-pointer"
            >
              {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>СОХРАНИТЬ</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Header Section / Profile Overview */}
        <div className="flex items-start gap-4 mb-6 pr-24">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2A0508] to-[#120304] border border-[#D4AF37]/50 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(255,107,53,0.25)] shrink-0">
            {agent.avatar || '🤖'}
          </div>

          <div className="flex-1">
            {!isEditing ? (
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-[#F5E6CC]">{agent.name}</h2>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-[#D4AF37]/40 bg-[#2A0508]/80 text-[#D4AF37]">
                    {agent.callsign}
                  </span>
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
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#D4AF37]/30 bg-[#120406] text-[#D4AF37] flex items-center gap-1">
                    <Award className="w-3 h-3 text-[#FF6B35]" />
                    УРОВЕНЬ {agent.experienceLevel || 50}
                  </span>
                </div>

                <p className="text-xs font-mono text-[#D4AF37]/90 mt-1">
                  Отряд: <strong className="text-[#F5E6CC]">{agent.squad}</strong> • Роль: <strong className="text-[#F5E6CC]">{agent.role}</strong>
                </p>
                <p className="text-xs text-[#A89F91] mt-1.5 leading-relaxed font-sans">{agent.bio}</p>
              </div>
            ) : (
              /* Editable Profile Details */
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[10px] font-mono text-[#7D7364] block mb-1">ИМЯ АГЕНТА</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-[#7D7364] block mb-1">ПОЗЫВНОЙ (CALLSIGN)</label>
                    <input
                      type="text"
                      value={editCallsign}
                      onChange={(e) => setEditCallsign(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="text-[10px] font-mono text-[#7D7364] block mb-1">РОЛЬ</label>
                    <input
                      type="text"
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-[#7D7364] block mb-1">ОТРЯД</label>
                    <select
                      value={editSquad}
                      onChange={(e) => setEditSquad(e.target.value as SquadId)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                    >
                      <option value="Mist-Squad">Mist-Squad</option>
                      <option value="SHADOW">SHADOW</option>
                      <option value="WATERFALL">WATERFALL</option>
                      <option value="FORECAST">FORECAST</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-[#7D7364] block mb-1">СТАТУС</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as Agent['status'])}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                    >
                      <option value="active">ACTIVE</option>
                      <option value="idle">IDLE</option>
                      <option value="busy">BUSY</option>
                      <option value="offline">OFFLINE</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#7D7364] block mb-1">БИОГРАФИЯ / ОПИСАНИЕ</label>
                  <textarea
                    rows={2}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-sans text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Neural Load & Performance Gauges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#0E0304] border border-[#D4AF37]/20">
            <span className="text-[10px] text-[#7D7364] block">ЭФФЕКТИВНОСТЬ</span>
            <span className="text-base font-bold text-[#4CAF50]">{agent.performance?.efficiency || 95}%</span>
          </div>

          <div className="p-3 rounded-xl bg-[#0E0304] border border-[#D4AF37]/20">
            <span className="text-[10px] text-[#7D7364] block">ОТКЛИК (MS)</span>
            <span className="text-base font-bold text-[#D4AF37]">{agent.performance?.responseTimeMs || 120} ms</span>
          </div>

          <div className="p-3 rounded-xl bg-[#0E0304] border border-[#D4AF37]/20">
            <span className="text-[10px] text-[#7D7364] block">НЕЙРОНАГРУЗКА</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-full bg-[#2A0508] h-2 rounded-full overflow-hidden border border-[#D4AF37]/20">
                <div
                  className="bg-gradient-to-r from-[#4CAF50] via-[#D4AF37] to-[#FF6B35] h-full rounded-full"
                  style={{ width: `${agent.performance?.neuralLoad || 20}%` }}
                />
              </div>
              <span className="font-bold text-[#FF6B35] text-xs">{agent.performance?.neuralLoad || 20}%</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#0E0304] border border-[#D4AF37]/20">
            <span className="text-[10px] text-[#7D7364] block">ВЫПОЛНЕНО ЗАДАЧ</span>
            <span className="text-base font-bold text-[#F5E6CC]">{agent.performance?.tasksSolved || 0}</span>
          </div>
        </div>

        {/* Skills & Specialization Matrix */}
        <div className="mb-5 p-3.5 rounded-xl bg-[#0E0304] border border-[#D4AF37]/25">
          <h3 className="font-cinzel text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <BrainCircuit className="w-3.5 h-3.5 text-[#FF6B35]" />
              НАВЫКИ И СПЕЦИАЛИЗАЦИЯ
            </span>
          </h3>

          <div className="flex flex-wrap gap-1.5 mb-2">
            {(isEditing ? skillsList : agent.skills).map((skill, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-[#140406] border border-[#D4AF37]/25 text-xs text-[#E2D9C8] font-mono flex items-center gap-1.5"
              >
                <span>{skill}</span>
                {isEditing && (
                  <button onClick={() => removeSkill(i)} className="text-[#FF6B35] hover:text-white">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditing && (
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                placeholder="Новый навык (например: A2A Zero-Trust Routing)..."
                className="flex-1 px-2.5 py-1 rounded bg-[#140406] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                onKeyDown={(e) => e.key === 'Enter' && addSkill()}
              />
              <button
                onClick={addSkill}
                className="px-3 py-1 bg-[#2A0508] border border-[#D4AF37]/50 text-xs text-[#D4AF37] rounded hover:border-[#FF6B35]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Assigned Equipment & Allocated Resources */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {/* Equipment */}
          <div className="p-3.5 rounded-xl bg-[#0E0304] border border-[#D4AF37]/25">
            <h3 className="font-cinzel text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-[#FF6B35]" />
              ЗАКРЕПЛЕННАЯ ЭКИПИРОВКА
            </h3>

            <div className="space-y-1.5 mb-2">
              {(isEditing ? equipmentList : (agent.equipment || ['Крипто-терминал Прометей'])).map((item, i) => (
                <div
                  key={i}
                  className="px-2.5 py-1 rounded bg-[#140406] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] flex items-center justify-between"
                >
                  <span>⚡ {item}</span>
                  {isEditing && (
                    <button onClick={() => removeEquipment(i)} className="text-[#FF6B35] hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {isEditing && (
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newEquipmentInput}
                  onChange={(e) => setNewEquipmentInput(e.target.value)}
                  placeholder="Добавить экипировку..."
                  className="flex-1 px-2.5 py-1 rounded bg-[#140406] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                  onKeyDown={(e) => e.key === 'Enter' && addEquipment()}
                />
                <button onClick={addEquipment} className="px-2.5 py-1 bg-[#2A0508] border border-[#D4AF37]/50 text-xs text-[#D4AF37] rounded">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Resources */}
          <div className="p-3.5 rounded-xl bg-[#0E0304] border border-[#D4AF37]/25">
            <h3 className="font-cinzel text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-[#4CAF50]" />
              ВЫДЕЛЕННЫЕ ВЫЧИСЛИТЕЛЬНЫЕ РЕСУРСЫ
            </h3>

            <div className="space-y-1.5 mb-2">
              {(isEditing ? resourcesList : (agent.resources || ['Сессионная память L1'])).map((res, i) => (
                <div
                  key={i}
                  className="px-2.5 py-1 rounded bg-[#140406] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] flex items-center justify-between"
                >
                  <span>🧠 {res}</span>
                  {isEditing && (
                    <button onClick={() => removeResource(i)} className="text-[#FF6B35] hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {isEditing && (
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newResourceInput}
                  onChange={(e) => setNewResourceInput(e.target.value)}
                  placeholder="Выделить ресурс..."
                  className="flex-1 px-2.5 py-1 rounded bg-[#140406] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                  onKeyDown={(e) => e.key === 'Enter' && addResource()}
                />
                <button onClick={addResource} className="px-2.5 py-1 bg-[#2A0508] border border-[#D4AF37]/50 text-xs text-[#D4AF37] rounded">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Multi-Tier Memory State */}
        <div className="mb-5 p-3.5 rounded-xl bg-[#0E0304] border border-[#D4AF37]/25">
          <h3 className="font-cinzel text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-[#4CAF50]" />
            СОСТОЯНИЕ ОРКЕСТРАТОРА ПАМЯТИ (2026 CLOUD SPECS)
          </h3>
          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex items-center justify-between text-[#A89F91]">
              <span className="text-[#FF6B35]">Redis Session:</span>
              <span className="text-[#E2D9C8]">{agent.memory?.redisSession || 'ACTIVE'}</span>
            </div>
            <div className="flex items-center justify-between text-[#A89F91]">
              <span className="text-[#D4AF37]">Firestore Working:</span>
              <span className="text-[#E2D9C8]">{agent.memory?.firestoreWorking || 'Синхронизировано'}</span>
            </div>
            <div className="flex items-center justify-between text-[#A89F91]">
              <span className="text-[#4CAF50]">Chroma Vector DB:</span>
              <span className="text-[#E2D9C8]">{agent.memory?.chromaVector || 'Индексировано'}</span>
            </div>
          </div>
        </div>

        {/* Current Active Task & History */}
        <div className="mb-5">
          <h3 className="font-cinzel text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            АКТИВНЫЕ И НАЗНАЧЕННЫЕ ЗАДАЧИ ({agentTasks.length})
          </h3>
          {agentTasks.length === 0 ? (
            <p className="text-xs text-[#7D7364] italic">Нет назначенных директив в данный момент.</p>
          ) : (
            <div className="space-y-2">
              {agentTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-2.5 rounded-lg bg-[#140406] border border-[#D4AF37]/20 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-medium text-[#E2D9C8] block">{task.title}</span>
                    <span className="text-[10px] font-mono text-[#7D7364]">Дедлайн: {task.dueDate} • Отряд: {task.squad}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-[#D4AF37]/30 text-[#D4AF37]">
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Send Direct AI Directive to Agent */}
        <div className="p-3.5 rounded-xl bg-gradient-to-b from-[#1F0407] to-[#0E0304] border border-[#FF6B35]/40">
          <h3 className="font-cinzel text-xs font-bold text-[#FF6B35] uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-[#FF6B35]" />
            ОТПРАВИТЬ ПРЯМУЮ ДИРЕКТИВУ АГЕНТУ ЧЕРЕЗ AI
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={directive}
              onChange={(e) => setDirective(e.target.value)}
              placeholder={`Команда для ${agent.name} (например: Провести сканирование шлюза)...`}
              className="flex-1 px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs text-[#E2D9C8] placeholder-[#7D7364] focus:outline-none focus:border-[#FF6B35]"
              onKeyDown={(e) => e.key === 'Enter' && handleSendDirective()}
            />
            <button
              onClick={handleSendDirective}
              disabled={isExecuting || !directive.trim()}
              className="px-4 py-2 rounded-lg bg-[#FF6B35]/20 border border-[#FF6B35] text-xs font-mono text-[#FF6B35] hover:bg-[#FF6B35]/30 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {isExecuting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>ВЫПОЛНИТЬ</span>
            </button>
          </div>

          {/* AI Execution Output */}
          {executionOutput && (
            <div className="mt-3 p-3 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] whitespace-pre-wrap max-h-44 overflow-y-auto">
              <span className="text-[10px] text-[#4CAF50] block mb-1">
                [ОТВЕТ АГЕНТА {agent.callsign}]:
              </span>
              {executionOutput}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
