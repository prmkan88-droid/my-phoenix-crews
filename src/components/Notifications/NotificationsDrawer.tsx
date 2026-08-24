import React from 'react';
import { SystemNotification, NotificationType } from '../../types';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Sparkles, 
  X, 
  Trash2, 
  CheckCheck, 
  Clock, 
  ShieldAlert, 
  BrainCircuit, 
  Users 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: SystemNotification[];
  onMarkAsRead: (id: string) => void;
  onDeleteNotification: (id: string) => void;
  onClearAll: () => void;
  onNavigateToTab?: (tab: string) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onDeleteNotification,
  onClearAll,
  onNavigateToTab,
}) => {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: NotificationType, severity?: string) => {
    switch (type) {
      case 'task_assignment':
        return <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />;
      case 'threat_detected':
        return <ShieldAlert className="w-4 h-4 text-[#FF6B35]" />;
      case 'squad_status':
        return <Users className="w-4 h-4 text-[#4CAF50]" />;
      case 'skill_created':
        return <BrainCircuit className="w-4 h-4 text-[#D4AF37]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#FFA500]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#040404]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#0A0304] border-l border-[#D4AF37]/30 h-full flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        {/* Header */}
        <div className="p-4 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#120406]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#2A0508] border border-[#D4AF37]/30 text-[#D4AF37]">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-cinzel text-sm font-bold text-[#F5E6CC] flex items-center gap-2">
                ЦЕНТР УВЕДОМЛЕНИЙ
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-[#FF6B35] text-[#040404] font-bold">
                    {unreadCount} новых
                  </span>
                )}
              </h2>
              <p className="text-[11px] font-cormorant text-[#D4AF37]/80">
                События отрядов, задачи и оповещения безопасности
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {notifications.length > 0 && (
              <button
                onClick={() => {
                  audioSynth.playTacticalChime('alert');
                  onClearAll();
                }}
                className="p-1.5 rounded-lg border border-[#FF6B35]/30 text-[#7D7364] hover:text-[#FF6B35] hover:border-[#FF6B35] transition-all text-xs flex items-center gap-1 cursor-pointer"
                title="Очистить все уведомления"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-[#D4AF37]/30 text-[#D4AF37] hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="py-16 text-center text-xs font-mono text-[#7D7364] flex flex-col items-center justify-center gap-2">
              <Bell className="w-8 h-8 opacity-30 text-[#D4AF37]" />
              <span>Все системы в норме. Уведомлений нет.</span>
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => !n.read && onMarkAsRead(n.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  n.read
                    ? 'bg-[#0E0304]/60 border-[#D4AF37]/10 text-[#A89F91]'
                    : 'bg-gradient-to-r from-[#1F0407] to-[#120304] border-[#D4AF37]/40 text-[#F5E6CC] shadow-[0_0_15px_rgba(212,175,55,0.08)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {getIcon(n.type, n.severity)}
                    <span className="font-cinzel text-xs font-bold uppercase tracking-wider">
                      {n.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-pulse" />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNotification(n.id);
                      }}
                      className="p-1 text-[#7D7364] hover:text-[#FF6B35] transition-colors"
                      title="Удалить"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <p className="text-xs mt-1.5 leading-relaxed font-sans">
                  {n.message}
                </p>

                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/5 text-[10px] font-mono text-[#7D7364]">
                  <span className="text-[#D4AF37]">{n.squad || 'Prometheus-HQ'}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{n.timestamp}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[#D4AF37]/20 bg-[#0E0304] text-[10px] font-mono text-[#7D7364] text-center">
          СИСТЕМА ТЕЛЕМЕТРИИ PROMETHEUS INFINITY • REAL-TIME DISPATCH
        </div>
      </div>
    </div>
  );
};
