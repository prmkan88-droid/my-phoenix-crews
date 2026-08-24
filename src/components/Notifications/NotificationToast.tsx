import React, { useEffect } from 'react';
import { SystemNotification } from '../../types';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Sparkles, 
  X, 
  ExternalLink 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface NotificationToastContainerProps {
  toasts: SystemNotification[];
  onDismiss: (id: string) => void;
  onSelectNotification?: (notif: SystemNotification) => void;
}

export const NotificationToastContainer: React.FC<NotificationToastContainerProps> = ({
  toasts,
  onDismiss,
  onSelectNotification,
}) => {
  const visibleToasts = toasts.slice(0, 4);

  useEffect(() => {
    if (visibleToasts.length > 0) {
      audioSynth.playTacticalChime('alert');
    }
  }, [visibleToasts.length]);

  if (visibleToasts.length === 0) return null;

  return (
    <div className="fixed bottom-12 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {visibleToasts.map((n) => {
        const isCritical = n.severity === 'critical' || n.type === 'threat_detected';
        const isSuccess = n.severity === 'success' || n.type === 'skill_created';

        return (
          <div
            key={n.id}
            className={`pointer-events-auto p-3.5 rounded-xl border backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-all animate-in slide-in-from-right duration-300 ${
              isCritical
                ? 'bg-[#2A0508]/95 border-[#FF6B35] text-[#FF6B35]'
                : isSuccess
                ? 'bg-[#0E1A0F]/95 border-[#4CAF50] text-[#4CAF50]'
                : 'bg-[#120406]/95 border-[#D4AF37]/50 text-[#F5E6CC]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {isCritical ? (
                  <Flame className="w-4 h-4 text-[#FF6B35] animate-pulse shrink-0" />
                ) : isSuccess ? (
                  <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
                )}
                <span className="font-cinzel text-xs font-bold uppercase tracking-wider">
                  {n.title}
                </span>
              </div>

              <button
                onClick={() => onDismiss(n.id)}
                className="p-1 rounded-md text-[#7D7364] hover:text-[#E2D9C8] hover:bg-[#000]/30 transition-all cursor-pointer"
                title="Закрыть уведомление"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs text-[#E2D9C8] mt-1.5 leading-relaxed font-sans">
              {n.message}
            </p>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10 text-[10px] font-mono text-[#A89F91]">
              <span>{n.squad || 'Prometheus Core'}</span>
              <span>{n.timestamp}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const NotificationToast = NotificationToastContainer;
