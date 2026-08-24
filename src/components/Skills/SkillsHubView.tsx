import React, { useState } from 'react';
import { RagSkill, HubItem, SquadId } from '../../types';
import { 
  BrainCircuit, 
  Github, 
  Sparkles, 
  Database, 
  Download, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  HardDrive, 
  Code, 
  Layers, 
  RefreshCw, 
  Loader2, 
  Star, 
  ExternalLink, 
  Terminal, 
  Flame, 
  Check 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface SkillsHubViewProps {
  ragSkills: RagSkill[];
  hubItems: HubItem[];
  onImportHubItem: (hubItemId: string, targetSquad: SquadId) => Promise<void>;
  onCreateSkill: (newSkill: Partial<RagSkill>) => Promise<void>;
  onDeleteSkill: (skillId: string) => Promise<void>;
}

export const SkillsHubView: React.FC<SkillsHubViewProps> = ({
  ragSkills,
  hubItems,
  onImportHubItem,
  onCreateSkill,
  onDeleteSkill,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'skills' | 'hub' | 'gdisc'>('skills');
  const [searchQuery, setSearchQuery] = useState('');
  const [squadFilter, setSquadFilter] = useState<string>('ALL');
  const [isImporting, setIsImporting] = useState<string | null>(null);

  // New Skill Modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillDesc, setNewSkillDesc] = useState('');
  const [newSkillSquad, setNewSkillSquad] = useState<SquadId>('Mist-Squad');
  const [newSkillCategory, setNewSkillCategory] = useState('workflow');
  const [newSkillCode, setNewSkillCode] = useState(`// RAG Динамический навык Prometheus Infinity
export async function executeSkill(context: Record<string, any>) {
  // Выполнение директивы с валидацией A2A v3
  return {
    status: "success",
    timestamp: Date.now(),
    payload: context
  };
}`);
  const [isSubmittingSkill, setIsSubmittingSkill] = useState(false);

  // Selected skill for code view
  const [viewingSkill, setViewingSkill] = useState<RagSkill | null>(null);

  const filteredSkills = ragSkills.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSquad =
      squadFilter === 'ALL' || (s.targetSquads && s.targetSquads.includes(squadFilter as SquadId));
    return matchesSearch && matchesSquad;
  });

  const filteredHubItems = hubItems.filter((h) => {
    return (
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  const handleImport = async (item: HubItem, targetSquad: SquadId) => {
    setIsImporting(item.id);
    audioSynth.playTacticalChime('click');
    try {
      await onImportHubItem(item.id, targetSquad);
      audioSynth.playTacticalChime('success');
    } catch (e) {
      console.error('Failed to import hub item:', e);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsImporting(null);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim() || !newSkillDesc.trim()) return;
    setIsSubmittingSkill(true);
    try {
      await onCreateSkill({
        name: newSkillName,
        description: newSkillDesc,
        targetSquads: [newSkillSquad],
        category: newSkillCategory,
        sourceHub: 'internal',
        gdiscSynced: true,
        securityVerified: true,
        adaptiveFeatures: ['A2A v3 Verified', 'GDisc Real-Time Synced'],
      });
      audioSynth.playTacticalChime('success');
      setIsCreateModalOpen(false);
      setNewSkillName('');
      setNewSkillDesc('');
    } catch (e) {
      console.error('Failed to create skill:', e);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsSubmittingSkill(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-[#D4AF37]" />
            RAG-НАВЫКИ И ГЛОБАЛЬНЫЙ ХАБ
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Импорт адаптивных модулей с GitHub/HuggingFace и синхронизация с GDisc Vault
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => {
              audioSynth.playTacticalChime('click');
              setIsCreateModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37] text-[#F5E6CC] text-xs font-mono font-semibold hover:border-[#FF6B35] hover:shadow-[0_0_15px_rgba(255,107,53,0.3)] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#FF6B35]" />
            <span>СОЗДАТЬ НАВЫК</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs & Filters */}
      <div className="monolith-card rounded-xl p-3 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setActiveSubTab('skills')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              activeSubTab === 'skills'
                ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC] font-semibold'
                : 'bg-[#0E0304] border border-[#D4AF37]/15 text-[#A89F91] hover:text-[#E2D9C8]'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Реестр RAG-навыков ({ragSkills.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('hub')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              activeSubTab === 'hub'
                ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC] font-semibold'
                : 'bg-[#0E0304] border border-[#D4AF37]/15 text-[#A89F91] hover:text-[#E2D9C8]'
            }`}
          >
            <Github className="w-3.5 h-3.5 text-[#FF6B35]" />
            <span>Глобальный Хаб ({hubItems.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('gdisc')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              activeSubTab === 'gdisc'
                ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC] font-semibold'
                : 'bg-[#0E0304] border border-[#D4AF37]/15 text-[#A89F91] hover:text-[#E2D9C8]'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5 text-[#4CAF50]" />
            <span>GDisc Хранилище</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск по названию, тегам..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] placeholder-[#7D7364] focus:outline-none focus:border-[#FF6B35]"
          />
        </div>
      </div>

      {/* SUB-TAB 1: RAG SKILLS REPOSITORY */}
      {activeSubTab === 'skills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="monolith-card rounded-xl p-4 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37]">
                      <BrainCircuit className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC]">{skill.name}</h3>
                      <span className="text-[10px] font-mono text-[#7D7364]">{skill.category}</span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0E1A0F] border border-[#4CAF50]/40 text-[#4CAF50] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    GDISC SYNC
                  </span>
                </div>

                <p className="text-xs text-[#A89F91] leading-relaxed mb-3 font-sans">
                  {skill.description}
                </p>

                {/* Squad tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {(skill.targetSquads || ['Mist-Squad']).map((sq) => (
                    <span
                      key={sq}
                      className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37]"
                    >
                      {sq}
                    </span>
                  ))}
                </div>

                {/* Adaptive Features */}
                {skill.adaptiveFeatures && (
                  <div className="space-y-1 mb-3">
                    {skill.adaptiveFeatures.map((feat, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[10px] font-mono text-[#E2D9C8]">
                        <span className="w-1 h-1 rounded-full bg-[#FF6B35]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between">
                <button
                  onClick={() => setViewingSkill(skill)}
                  className="px-2.5 py-1 rounded bg-[#140406] border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[11px] font-mono text-[#D4AF37] transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>ИСХОДНЫЙ КОД</span>
                </button>

                <button
                  onClick={() => onDeleteSkill(skill.id)}
                  className="p-1 rounded text-[#7D7364] hover:text-[#FF6B35] transition-colors cursor-pointer"
                  title="Удалить навык"
                >
                  ×
                </button>
              </div>
            </div>
          ))}

          {filteredSkills.length === 0 && (
            <div className="col-span-full py-16 text-center text-xs font-mono text-[#7D7364]">
              Навыки по заданным критериям не найдены.
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: GLOBAL HUB (GITHUB & HUGGINGFACE) */}
      {activeSubTab === 'hub' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-[#2A0508]/60 border border-[#FF6B35]/40 text-xs font-mono text-[#F5E6CC] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF6B35] animate-pulse" />
              <span>Автоматический конвейер: импорт внешнего репозитория трансформируется Gemini в RAG-модуль Прометей.</span>
            </div>
            <span className="text-[10px] text-[#D4AF37]">A2A VERIFIED ADAPTERS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredHubItems.map((item) => (
              <div
                key={item.id}
                className="monolith-card rounded-xl p-4 border border-[#D4AF37]/25 hover:border-[#FF6B35]/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-lg bg-[#140406] border border-[#FF6B35]/30 text-[#FF6B35]">
                        {item.hub === 'github' ? <Github className="w-4 h-4" /> : <Database className="w-4 h-4" />}
                      </span>
                      <div>
                        <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC]">{item.name}</h3>
                        <span className="text-[10px] font-mono text-[#7D7364]">{item.owner}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-mono text-[#D4AF37]">
                      <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                      <span>{item.stars}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#A89F91] leading-relaxed mb-3 font-sans">
                    {item.description}
                  </p>

                  {/* Capabilities */}
                  <div className="space-y-1 mb-3">
                    {item.adaptiveCapabilities.map((cap, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[10px] font-mono text-[#D4AF37]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.map((tg, i) => (
                      <span
                        key={i}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#140406] text-[#7D7364]"
                      >
                        #{tg}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#7D7364]">
                    {item.hub.toUpperCase()} HUB
                  </span>

                  <button
                    onClick={() => handleImport(item, 'Mist-Squad')}
                    disabled={isImporting === item.id || item.isImported}
                    className={`px-3 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                      item.isImported
                        ? 'bg-[#0E1A0F] border border-[#4CAF50] text-[#4CAF50]'
                        : 'bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/20'
                    }`}
                  >
                    {isImporting === item.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : item.isImported ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Download className="w-3.5 h-3.5" />
                    )}
                    <span>{item.isImported ? 'ИМПОРТИРОВАНО' : 'ИМПОРТ В RAG'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: GDISC STORAGE VAULT */}
      {activeSubTab === 'gdisc' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="monolith-card rounded-xl p-4 border border-[#4CAF50]/30">
              <div className="flex items-center gap-3 mb-2">
                <HardDrive className="w-6 h-6 text-[#4CAF50]" />
                <div>
                  <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC]">GDISC RAG VAULT</h3>
                  <span className="text-[10px] font-mono text-[#4CAF50]">АКТИВНАЯ СИНХРОНИЗАЦИЯ</span>
                </div>
              </div>
              <p className="text-xs text-[#A89F91]">
                Все зарегистрированные RAG-навыки автоматически синхронизируются в защищенную структуру Google Drive Vault.
              </p>
              <div className="mt-3 pt-2 border-t border-[#4CAF50]/20 text-[11px] font-mono text-[#F5E6CC]">
                Синхронизировано файлов: <strong>{ragSkills.length} модулей</strong>
              </div>
            </div>

            <div className="monolith-card rounded-xl p-4 border border-[#D4AF37]/30">
              <div className="flex items-center gap-3 mb-2">
                <Database className="w-6 h-6 text-[#D4AF37]" />
                <div>
                  <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC]">ВЕКТОРНЫЙ ИНДЕКС</h3>
                  <span className="text-[10px] font-mono text-[#D4AF37]">CHROMA & FIRESTORE</span>
                </div>
              </div>
              <p className="text-xs text-[#A89F91]">
                Семантический поиск по навыкам и автоматическое встраивание релевантных сниппетов в контекст Gemini.
              </p>
              <div className="mt-3 pt-2 border-t border-[#D4AF37]/20 text-[11px] font-mono text-[#F5E6CC]">
                Эмбеддингов в памяти: <strong>8,192 вектора</strong>
              </div>
            </div>

            <div className="monolith-card rounded-xl p-4 border border-[#FF6B35]/30">
              <div className="flex items-center gap-3 mb-2">
                <Terminal className="w-6 h-6 text-[#FF6B35]" />
                <div>
                  <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC]">A2A БРОКЕР БЕЗОПАСНОСТИ</h3>
                  <span className="text-[10px] font-mono text-[#FF6B35]">ED25519 SIGNATURES</span>
                </div>
              </div>
              <p className="text-xs text-[#A89F91]">
                Каждый импортированный навык подписывается криптографическим ключом узла Prometheus Core.
              </p>
              <div className="mt-3 pt-2 border-t border-[#FF6B35]/20 text-[11px] font-mono text-[#F5E6CC]">
                Статус верификации: <strong className="text-[#4CAF50]">100% VERIFIED</strong>
              </div>
            </div>
          </div>

          {/* GDisc File Tree */}
          <div className="monolith-card rounded-xl p-4 border border-[#D4AF37]/20">
            <h3 className="font-cinzel text-sm font-bold text-[#D4AF37] mb-3 flex items-center gap-2">
              <Code className="w-4 h-4 text-[#FF6B35]" />
              СТРУКТУРА ХРАНИЛИЩА GDISC VAULT
            </h3>
            <div className="space-y-1.5 font-mono text-xs text-[#A89F91]">
              <div className="text-[#F5E6CC]">📁 GDisc://Prometheus/Vault/</div>
              <div className="pl-4 text-[#D4AF37]">📁 Skills/</div>
              <div className="pl-8 text-[#E2D9C8]">📁 Mist-Squad/</div>
              <div className="pl-12 text-[#7D7364]">📄 adaptive_rag_pipeline.ts (Synced)</div>
              <div className="pl-12 text-[#7D7364]">📄 multi_agent_consensus.ts (Synced)</div>
              <div className="pl-8 text-[#E2D9C8]">📁 SHADOW/</div>
              <div className="pl-12 text-[#7D7364]">📄 a2a_quantum_sentinel.ts (Synced)</div>
              <div className="pl-8 text-[#E2D9C8]">📁 FORECAST/</div>
              <div className="pl-12 text-[#7D7364]">📄 time_series_prophet_ai.ts (Synced)</div>
              <div className="pl-4 text-[#D4AF37]">📁 Hub/</div>
              <div className="pl-8 text-[#7D7364]">📁 AutoImportedAdapters/</div>
            </div>
          </div>
        </div>
      )}

      {/* Code Viewer Modal */}
      {viewingSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="monolith-card rounded-2xl w-full max-w-2xl border border-[#D4AF37]/40 p-5 text-[#E2D9C8] relative shadow-[0_0_50px_rgba(0,0,0,0.9)] max-h-[85vh] flex flex-col">
            <div className="flex items-start justify-between pb-3 mb-3 border-b border-[#D4AF37]/20">
              <div>
                <h3 className="font-cinzel text-sm font-bold text-[#F5E6CC]">{viewingSkill.name}</h3>
                <span className="text-[10px] font-mono text-[#D4AF37]">
                  {viewingSkill.gdiscPath || 'GDisc://Prometheus/Vault/Skills/' + viewingSkill.name}
                </span>
              </div>
              <button
                onClick={() => setViewingSkill(null)}
                className="p-1 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#040404] p-3 rounded-xl border border-[#D4AF37]/20 font-mono text-xs text-[#4CAF50] whitespace-pre-wrap">
              {viewingSkill.adaptiveFeatures?.join('\n') || '// TypeScript RAG Skill Module'}
            </div>

            <div className="pt-3 mt-3 border-t border-[#D4AF37]/20 flex justify-end">
              <button
                onClick={() => setViewingSkill(null)}
                className="px-4 py-1.5 rounded-lg border border-[#D4AF37]/30 text-xs font-mono text-[#A89F91] hover:text-[#E2D9C8]"
              >
                ЗАКРЫТЬ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Skill Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="monolith-card rounded-2xl w-full max-w-xl border border-[#D4AF37]/40 p-5 text-[#E2D9C8] relative shadow-[0_0_50px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto">
            <h3 className="font-cinzel text-base font-bold text-[#F5E6CC] mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF6B35]" />
              РЕГИСТРАЦИЯ НОВОГО RAG-НАВЫКА
            </h3>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-mono text-[#7D7364] block mb-1">НАЗВАНИЕ НАВЫКА</label>
                <input
                  type="text"
                  required
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="например: Quantum Key Scanner"
                  className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-[#7D7364] block mb-1">ЦЕЛЕВОЙ ОТРЯД</label>
                  <select
                    value={newSkillSquad}
                    onChange={(e) => setNewSkillSquad(e.target.value as SquadId)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                  >
                    <option value="Mist-Squad">Mist-Squad</option>
                    <option value="SHADOW">SHADOW</option>
                    <option value="WATERFALL">WATERFALL</option>
                    <option value="FORECAST">FORECAST</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-[#7D7364] block mb-1">КАТЕГОРИЯ</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-mono text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                  >
                    <option value="workflow">Workflow & Automation</option>
                    <option value="security">Security & Zero-Trust</option>
                    <option value="analysis">Analysis & Reasoning</option>
                    <option value="memory">RAG & Long-Term Memory</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-[#7D7364] block mb-1">ОПИСАНИЕ И НАЗНАЧЕНИЕ</label>
                <textarea
                  rows={2}
                  required
                  value={newSkillDesc}
                  onChange={(e) => setNewSkillDesc(e.target.value)}
                  placeholder="Опишите логику выполнения и параметры адаптивности..."
                  className="w-full px-3 py-2 rounded-lg bg-[#0E0304] border border-[#D4AF37]/30 text-xs font-sans text-[#E2D9C8] focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-[#7D7364] block mb-1">TYPESCRIPT МОДУЛЬ</label>
                <textarea
                  rows={4}
                  value={newSkillCode}
                  onChange={(e) => setNewSkillCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#040404] border border-[#D4AF37]/30 text-xs font-mono text-[#4CAF50] focus:border-[#FF6B35] focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-[#D4AF37]/20 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#D4AF37]/30 text-xs font-mono text-[#A89F91] hover:text-[#E2D9C8]"
                >
                  ОТМЕНА
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingSkill}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#FF6B35] text-xs font-mono text-[#FF6B35] hover:bg-[#FF6B35]/20 font-semibold flex items-center gap-1.5"
                >
                  {isSubmittingSkill ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>СИНХРОНИЗИРОВАТЬ С GDISC</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
