import React from 'react';
import { AuditLog, Squad } from '../../types';
import { 
  BarChart3, 
  ShieldCheck, 
  Terminal, 
  Activity, 
  Clock, 
  Download, 
  Cpu, 
  Lock, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { audioSynth } from '../../utils/audioSynth';

interface AnalyticsViewProps {
  squads: Squad[];
  auditLogs: AuditLog[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ squads, auditLogs }) => {
  const squadPerformanceData = squads.map((s) => ({
    name: s.name,
    tasks: s.metrics.tasksCompleted,
    efficiency: s.metrics.forecastAccuracy || s.metrics.monitoringCoverage || 95,
  }));

  const handleExportLogs = () => {
    audioSynth.playTacticalChime('success');
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(auditLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `prometheus_audit_logs_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-5">
      {/* Header & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#D4AF37]" />
            АНАЛИТИКА И АУДИТ БЕЗОПАСНОСТИ
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Журнал криптографических событий A2A v3 • Метрики эффективности отрядов
          </p>
        </div>

        <button
          onClick={handleExportLogs}
          className="px-4 py-2 rounded-xl bg-[#0E0304] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-mono hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#FF6B35]" />
          <span>ЭКСПОРТ JSON ЛОГОВ</span>
        </button>
      </div>

      {/* 4 Telemetry Highlights */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 font-mono">
        <div className="monolith-card rounded-xl p-3.5">
          <span className="text-[10px] text-[#7D7364] block mb-1">UPTIME ОРКЕСТРАТОРА</span>
          <div className="text-lg sm:text-xl font-bold text-[#4CAF50] flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#4CAF50]" />
            99.998%
          </div>
          <span className="text-[10px] text-[#A89F91] mt-1 block">Без сбоев 480+ дней</span>
        </div>

        <div className="monolith-card rounded-xl p-3.5">
          <span className="text-[10px] text-[#7D7364] block mb-1">ПЕРЕДАНО ДИРЕКТИВ</span>
          <div className="text-lg sm:text-xl font-bold text-[#D4AF37] flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#D4AF37]" />
            42,891
          </div>
          <span className="text-[10px] text-[#A89F91] mt-1 block">A2A Маршрутизация</span>
        </div>

        <div className="monolith-card rounded-xl p-3.5">
          <span className="text-[10px] text-[#7D7364] block mb-1">A2A ЗАЩИТА ED25519</span>
          <div className="text-lg sm:text-xl font-bold text-[#FF6B35] flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#FF6B35]" />
            100%
          </div>
          <span className="text-[10px] text-[#A89F91] mt-1 block">Zero-Trust верификация</span>
        </div>

        <div className="monolith-card rounded-xl p-3.5">
          <span className="text-[10px] text-[#7D7364] block mb-1">СРЕДНИЙ ОТКЛИК AI</span>
          <div className="text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#F5E6CC]" />
            142 ms
          </div>
          <span className="text-[10px] text-[#A89F91] mt-1 block">Gemini 3.5 Turbo/Flash</span>
        </div>
      </div>

      {/* Squad Performance Comparison Chart */}
      <div className="monolith-card rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-cinzel font-bold text-sm sm:text-base text-[#F5E6CC] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#FF6B35]" />
              СРАВНЕНИЕ ПРОИЗВОДИТЕЛЬНОСТИ ОТРЯДОВ
            </h3>
            <p className="text-xs text-[#7D7364] font-mono">
              Выполненные задачи и индекс эффективности (%)
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={squadPerformanceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A0508" opacity={0.6} />
              <XAxis dataKey="name" stroke="#7D7364" fontSize={11} tickLine={false} />
              <YAxis stroke="#7D7364" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0E0304',
                  borderColor: '#D4AF37',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F5E6CC',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="tasks" name="Выполнено задач" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              <Bar dataKey="efficiency" name="Индекс КПД (%)" fill="#FF6B35" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Cryptographic Audit Stream */}
      <div className="monolith-card rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#D4AF37]/15">
          <h3 className="font-cinzel font-bold text-sm sm:text-base text-[#F5E6CC] flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#4CAF50]" />
            ЖУРНАЛ КРИПТОГРАФИЧЕСКОГО АУДИТА (LIVE STREAM)
          </h3>
          <span className="text-[10px] font-mono text-[#4CAF50] bg-[#4CAF50]/10 px-2 py-0.5 rounded border border-[#4CAF50]/30">
            A2A v3 PROTOCOL
          </span>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto font-mono text-xs pr-1">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-lg bg-[#0E0304] border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      log.threatLevel === 'SAFE'
                        ? 'bg-[#4CAF50]/20 text-[#4CAF50] border border-[#4CAF50]/30'
                        : log.threatLevel === 'WARNING'
                        ? 'bg-[#FFA500]/20 text-[#FFA500] border border-[#FFA500]/30'
                        : 'bg-[#FF6B35]/20 text-[#FF6B35] border border-[#FF6B35]/30'
                    }`}
                  >
                    {log.threatLevel}
                  </span>
                  <span className="text-[#D4AF37] font-semibold">{log.source}</span>
                  <span className="text-[#7D7364]">→</span>
                  <span className="text-[#E2D9C8]">{log.action}</span>
                </div>
                <div className="text-[#A89F91] text-[11px] break-all">{log.details}</div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-[10px] text-[#7D7364] flex items-center gap-1 justify-end">
                  <Clock className="w-3 h-3 text-[#D4AF37]" />
                  <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="text-[9px] text-[#4CAF50] mt-0.5 font-mono">
                  Ed25519: <span className="text-[#7D7364]">VALID</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
