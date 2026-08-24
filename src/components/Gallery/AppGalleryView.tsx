import React, { useState } from 'react';
import { AppGalleryItem } from '../../types';
import { 
  Layers, 
  Search, 
  Filter, 
  ExternalLink, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Sparkles, 
  Flame, 
  Cpu, 
  ArrowUpRight, 
  CheckCircle2 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface AppGalleryViewProps {
  items: AppGalleryItem[];
  onLaunchApp?: (item: AppGalleryItem) => void;
}

export const AppGalleryView: React.FC<AppGalleryViewProps> = ({ items, onLaunchApp }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeItem, setActiveItem] = useState<AppGalleryItem | null>(null);

  const categories = [
    { id: 'ALL', label: 'Все сервисы' },
    { id: 'tactical', label: 'Тактические модули' },
    { id: 'security', label: 'Безопасность A2A' },
    { id: 'analytics', label: 'Аналитика и AI' },
    { id: 'comms', label: 'Связь и телеметрия' },
  ];

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleLaunch = (item: AppGalleryItem) => {
    audioSynth.playTacticalChime('success');
    if (onLaunchApp) {
      onLaunchApp(item);
    } else {
      setActiveItem(item);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#D4AF37]" />
            ГАЛЕРЕЯ ПРИЛОЖЕНИЙ ПРОМЕТЕЙ INFINITY
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Каталог развернутых микросервисов, тактических терминалов и аналитических узлов
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#4CAF50] bg-[#0E1A0F] border border-[#4CAF50]/30 px-3 py-1.5 rounded-xl">
          <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
          <span>СЕРВИСЫ АКТИВНЫ (100% ONLINE)</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="monolith-card rounded-xl p-3 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          <Filter className="w-3.5 h-3.5 text-[#7D7364] shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                audioSynth.playTacticalChime('click');
                setSelectedCategory(cat.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#2A0508] border border-[#D4AF37] text-[#F5E6CC] font-semibold'
                  : 'bg-[#0E0304] border border-[#D4AF37]/15 text-[#A89F91] hover:text-[#E2D9C8]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск по галерее приложений..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#0E0304] border border-[#D4AF37]/20 text-xs font-mono text-[#E2D9C8] placeholder-[#7D7364] focus:outline-none focus:border-[#FF6B35]"
          />
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="monolith-card rounded-2xl p-5 border border-[#D4AF37]/25 hover:border-[#FF6B35]/60 transition-all duration-300 flex flex-col justify-between group shadow-lg"
          >
            <div>
              {/* Header inside card */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2A0508] to-[#120304] border border-[#D4AF37]/40 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                    {item.icon || '⚡'}
                  </div>
                  <div>
                    <h3 className="font-cinzel font-bold text-sm sm:text-base text-[#F5E6CC] group-hover:text-[#FF6B35] transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-mono text-[#D4AF37] uppercase">
                      {item.category} • v{item.version || '1.0'}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    item.status === 'active' || item.status === 'online'
                      ? 'bg-[#0E1A0F] border-[#4CAF50]/40 text-[#4CAF50]'
                      : 'bg-[#1A0F0E] border-[#FF6B35]/40 text-[#FF6B35]'
                  }`}
                >
                  {item.status?.toUpperCase() || 'ONLINE'}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-[#A89F91] leading-relaxed mb-4 font-sans line-clamp-3">
                {item.description}
              </p>

              {/* Tags */}
              {item.tags && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.tags.map((t, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#140406] border border-[#D4AF37]/20 text-[#D4AF37]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              {/* Telemetry row */}
              <div className="pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between text-[10px] font-mono text-[#7D7364] mb-3">
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#4CAF50]" />
                  Uptime: 99.98%
                </span>
                <span className="flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-[#FF6B35]" />
                  Latency: 18ms
                </span>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleLaunch(item)}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37]/40 group-hover:border-[#FF6B35] text-xs font-mono font-semibold text-[#F5E6CC] group-hover:text-[#FF6B35] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>ЗАПУСТИТЬ ТЕРМИНАЛ</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF6B35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="py-20 text-center text-xs font-mono text-[#7D7364] border border-dashed border-[#D4AF37]/20 rounded-2xl">
          В выбранной категории сервисы не обнаружены.
        </div>
      )}

      {/* App Terminal Simulation Preview Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040404]/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="monolith-card rounded-2xl w-full max-w-2xl border border-[#D4AF37]/40 p-6 text-[#E2D9C8] relative shadow-[0_0_50px_rgba(0,0,0,0.9)] max-h-[85vh] flex flex-col">
            <div className="flex items-start justify-between pb-3 mb-4 border-b border-[#D4AF37]/20">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{activeItem.icon || '⚡'}</span>
                <div>
                  <h3 className="font-cinzel text-base font-bold text-[#F5E6CC]">{activeItem.title}</h3>
                  <span className="text-xs font-mono text-[#4CAF50]">АКТИВНЫЙ СЕАНС ТЕРМИНАЛА</span>
                </div>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-1 rounded-lg bg-[#140406] border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 bg-[#060203] p-4 rounded-xl border border-[#D4AF37]/20 font-mono text-xs text-[#A89F91]">
              <div className="text-[#D4AF37]">[ИНИЦИАЛИЗАЦИЯ ТЕРМИНАЛА]: {activeItem.title} v{activeItem.version}</div>
              <div className="text-[#4CAF50]">[БЕЗОПАСНОСТЬ]: A2A v3 Handshake OK. Ed25519 Verified.</div>
              <div className="text-[#E2D9C8]">[GDISC ПАМЯТЬ]: Связь с RAG Vault установлена (1.2 ms).</div>
              <p className="text-[#F5E6CC] mt-3 font-sans text-sm">{activeItem.description}</p>
            </div>

            <div className="pt-4 mt-4 border-t border-[#D4AF37]/20 flex items-center justify-end">
              <button
                onClick={() => setActiveItem(null)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#2A0508] to-[#1F0407] border border-[#D4AF37] text-xs font-mono text-[#F5E6CC]"
              >
                ЗАКРЫТЬ ТЕРМИНАЛ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
