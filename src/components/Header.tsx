import React from 'react';
import { 
  Flame, 
  LayoutDashboard, 
  Users, 
  CheckSquare, 
  BarChart3, 
  ShieldCheck, 
  Cpu, 
  Volume2, 
  VolumeX, 
  Play, 
  Radio, 
  Bell, 
  MessageSquare, 
  BrainCircuit, 
  Layers 
} from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

export type TabType = 
  | 'dashboard' 
  | 'agents' 
  | 'tasks' 
  | 'chat' 
  | 'skills' 
  | 'gallery' 
  | 'analytics' 
  | 'security' 
  | 'router';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenCutscene: () => void;
  soundActive: boolean;
  setSoundActive: (active: boolean) => void;
  activeAgentsCount: number;
  totalThreats: number;
  unreadNotificationsCount?: number;
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenCutscene,
  soundActive,
  setSoundActive,
  activeAgentsCount,
  totalThreats,
  unreadNotificationsCount = 0,
  onOpenNotifications,
}) => {
  const handleToggleSound = () => {
    const next = audioSynth.toggleAmbiance();
    setSoundActive(next);
    audioSynth.playTacticalChime('click');
  };

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Дашборд', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'agents', label: 'Агенты', icon: <Users className="w-4 h-4" /> },
    { id: 'tasks', label: 'Задачи', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'chat', label: 'Google Chat', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'skills', label: 'RAG & Хаб', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'gallery', label: 'Галерея', icon: <Layers className="w-4 h-4" /> },
    { id: 'analytics', label: 'Аналитика', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'security', label: 'Безопасность', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'router', label: 'Роутер Моделей', icon: <Cpu className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#040404]/90 backdrop-blur-md border-b border-[#D4AF37]/20 px-3 sm:px-6 py-3">
      {/* Top Banner Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        {/* Brand & Subtitle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#2A0508] to-[#120304] border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(255,107,53,0.3)]">
              <span className="text-xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FF6B35]">
                ∞
              </span>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B35] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6B35]"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-cinzel text-lg sm:text-xl font-bold tracking-wider text-[#F2ECE1] flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#FF6B35] inline animate-flicker" />
                  PRM-Orchestrator
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono rounded border border-[#D4AF37]/30 bg-[#2A0508]/60 text-[#D4AF37]">
                  PROMETHEUS v1.0
                </span>
              </div>
              <p className="text-xs font-cormorant text-[#D4AF37]/80 hidden md:block">
                Управление отрядами и задачами в реальном времени • Архитектура Мироздания
              </p>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {onOpenNotifications && (
              <button
                onClick={() => {
                  audioSynth.playTacticalChime('click');
                  onOpenNotifications();
                }}
                className="relative p-2 rounded-lg border border-[#D4AF37]/30 bg-[#140406] text-[#D4AF37]"
                title="Уведомления"
              >
                <Bell className="w-4 h-4 text-[#D4AF37]" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF6B35] text-[9px] font-mono text-white flex items-center justify-center font-bold">
                    {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={handleToggleSound}
              className="p-2 rounded-lg border border-[#D4AF37]/30 bg-[#140406] text-[#D4AF37]"
              title="Переключить звук"
            >
              {soundActive ? <Volume2 className="w-4 h-4 text-[#FF6B35]" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenCutscene}
              className="p-2 rounded-lg border border-[#FF6B35]/40 bg-[#1A0507] text-[#E2D9C8]"
              title="Запустить Пролог"
            >
              <Play className="w-4 h-4 text-[#FF6B35]" />
            </button>
          </div>
        </div>

        {/* Live Status Indicators (Desktop) */}
        <div className="hidden lg:flex items-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg border border-[#D4AF37]/20 bg-[#0E0304]">
            <Radio className="w-3.5 h-3.5 text-[#4CAF50] animate-pulse" />
            <span className="text-[#A0937D]">ЯДРО:</span>
            <span className="text-[#4CAF50] font-semibold">ONLINE</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-lg border border-[#D4AF37]/20 bg-[#0E0304]">
            <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[#A0937D]">АКТИВНЫХ АГЕНТОВ:</span>
            <span className="text-[#D4AF37] font-semibold">{activeAgentsCount}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-lg border border-[#D4AF37]/20 bg-[#0E0304]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B35]" />
            <span className="text-[#A0937D]">A2A ШЛЮЗ:</span>
            <span className="text-[#FF6B35] font-semibold">SECURE</span>
          </div>

          {/* Sound, Notification & Cutscene Buttons */}
          <div className="flex items-center gap-2 ml-2">
            {onOpenNotifications && (
              <button
                onClick={() => {
                  audioSynth.playTacticalChime('click');
                  onOpenNotifications();
                }}
                className="relative flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D4AF37]/30 bg-[#140406] text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#F5E6CC] transition-all cursor-pointer"
                title="Центр Уведомлений"
              >
                <Bell className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>СИГНАЛЫ</span>
                {unreadNotificationsCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-[#FF6B35] text-[10px] font-mono text-[#040404] font-bold">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={handleToggleSound}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D4AF37]/30 bg-[#140406] text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
            >
              {soundActive ? <Volume2 className="w-3.5 h-3.5 text-[#FF6B35]" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundActive ? 'ЭМБИЕНТ' : 'ТИШИНА'}</span>
            </button>

            <button
              onClick={onOpenCutscene}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#FF6B35]/40 bg-[#2A0508]/80 text-[#E2D9C8] hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#FF6B35]" />
              <span>ПРОЛОГ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Glowing Gold Divider */}
      <div className="gold-divider my-2.5" />

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 scrollbar-none">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                audioSynth.playTacticalChime('click');
                setActiveTab(item.id);
              }}
              className={`flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-[#2A0508] to-[#1F0407] text-[#F5E6CC] border border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.25)] font-semibold'
                  : 'text-[#A89F91] hover:text-[#F2ECE1] hover:bg-[#140406]/70 border border-transparent'
              }`}
            >
              <span className={isActive ? 'text-[#FF6B35]' : 'text-[#8A8071]'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
