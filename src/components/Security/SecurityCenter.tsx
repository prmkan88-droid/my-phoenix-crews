import React, { useState } from 'react';
import { Threat } from '../../types';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Key, 
  Server, 
  Database, 
  Cpu, 
  Play, 
  CheckCircle2, 
  AlertOctagon, 
  RefreshCw, 
  FileCheck 
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

interface SecurityCenterProps {
  threats: Threat[];
  onNeutralizeThreat: (threatId: string) => void;
  onRunSecurityScan: () => Promise<string>;
}

export const SecurityCenter: React.FC<SecurityCenterProps> = ({
  threats,
  onNeutralizeThreat,
  onRunSecurityScan,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const handleScan = async () => {
    setIsScanning(true);
    setScanResult(null);
    audioSynth.playTacticalChime('surge');

    try {
      const result = await onRunSecurityScan();
      setScanResult(result);
      audioSynth.playTacticalChime('success');
    } catch (e: any) {
      setScanResult(`Ошибка сканирования: ${e.message}`);
      audioSynth.playTacticalChime('alert');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Scan Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-cinzel text-lg sm:text-xl font-bold text-[#F5E6CC] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF6B35]" />
            ЦЕНТР БЕЗОПАСНОСТИ A2A v3 & ZERO-TRUST
          </h2>
          <p className="text-xs font-cormorant text-[#D4AF37]/80">
            Криптографическая верификация Ed25519 • Оркестратор памяти 2026 Cloud Specs
          </p>
        </div>

        <button
          onClick={handleScan}
          disabled={isScanning}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A0508] via-[#1A0406] to-[#2A0508] border border-[#FF6B35] text-[#F5E6CC] text-xs font-mono font-semibold hover:shadow-[0_0_25px_rgba(255,107,53,0.4)] disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          {isScanning ? (
            <RefreshCw className="w-4 h-4 text-[#FF6B35] animate-spin" />
          ) : (
            <Play className="w-4 h-4 text-[#FF6B35]" />
          )}
          <span>{isScanning ? 'СКАНИРОВАНИЕ СИСТЕМЫ...' : 'ЗАПУСТИТЬ ANTIGRAVITY СКАН'}</span>
        </button>
      </div>

      {/* Security Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        {/* Card 1: A2A v3 Protocol */}
        <div className="monolith-card rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#FF6B35]">
              <Lock className="w-4 h-4" />
              <h3 className="font-cinzel font-bold text-sm text-[#E2D9C8]">A2A v3 БРОКЕР</h3>
            </div>
            <p className="text-[#A89F91] text-[11px] mb-3 leading-relaxed">
              Cloudflare Security Broker с проверкой Ed25519 подписей и двойных хеш-тегов (Replay-Proof).
            </p>
          </div>
          <div className="space-y-1.5 pt-2 border-t border-[#D4AF37]/15">
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Шлюз:</span>
              <span className="text-[#4CAF50]">АКТИВЕН</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Подпись:</span>
              <span className="text-[#D4AF37]">Ed25519 SHA-512</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Replay Shield:</span>
              <span className="text-[#4CAF50]">100% OK</span>
            </div>
          </div>
        </div>

        {/* Card 2: 2026 Cloud Specs Memory Orchestrator */}
        <div className="monolith-card rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#D4AF37]">
              <Database className="w-4 h-4" />
              <h3 className="font-cinzel font-bold text-sm text-[#E2D9C8]">ОРКЕСТРАТОР ПАМЯТИ</h3>
            </div>
            <p className="text-[#A89F91] text-[11px] mb-3 leading-relaxed">
              Трёхуровневая изолированная модель: Redis (Сессии) + Firestore (Рабочая) + ChromaDB (Вектора).
            </p>
          </div>
          <div className="space-y-1.5 pt-2 border-t border-[#D4AF37]/15">
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Redis Сессии:</span>
              <span className="text-[#E2D9C8]">Шифрование AES-256</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Firestore:</span>
              <span className="text-[#4CAF50]">Синхронизировано</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Chroma Vectors:</span>
              <span className="text-[#D4AF37]">2026 Spec Compliant</span>
            </div>
          </div>
        </div>

        {/* Card 3: AntiGravity Multi-Model Router Engine */}
        <div className="monolith-card rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-[#4CAF50]">
              <Cpu className="w-4 h-4" />
              <h3 className="font-cinzel font-bold text-sm text-[#E2D9C8]">ZERO-TRUST ROUTER</h3>
            </div>
            <p className="text-[#A89F91] text-[11px] mb-3 leading-relaxed">
              Инспекция каждого входящего промпта на попытки DAN/Jailbreak и автоматическая маршрутизация.
            </p>
          </div>
          <div className="space-y-1.5 pt-2 border-t border-[#D4AF37]/15">
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Security Engine:</span>
              <span className="text-[#FF6B35]">AntiGravity v2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Reasoning:</span>
              <span className="text-[#D4AF37]">Gemini 3.5 Turbo</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7D7364]">Инъекции:</span>
              <span className="text-[#4CAF50]">0 допущено</span>
            </div>
          </div>
        </div>
      </div>

      {/* Security Scan Output */}
      {scanResult && (
        <div className="monolith-card rounded-xl p-4 border border-[#4CAF50]/40 bg-[#0A140A]/40 font-mono text-xs text-[#E2D9C8] space-y-2">
          <div className="flex items-center gap-2 text-[#4CAF50] font-bold">
            <FileCheck className="w-4 h-4" />
            <span>ОТЧЁТ ANTIGRAVITY СКАНИРОВАНИЯ</span>
          </div>
          <div className="p-3 rounded-lg bg-[#040404] border border-[#4CAF50]/30 whitespace-pre-wrap leading-relaxed">
            {scanResult}
          </div>
        </div>
      )}

      {/* Threat Defense Console */}
      <div className="monolith-card rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#D4AF37]/15">
          <h3 className="font-cinzel font-bold text-sm sm:text-base text-[#F5E6CC] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#FF6B35]" />
            РЕЕСТР ЗАФИКСИРОВАННЫХ УГРОЗ И ИНЦИДЕНТОВ
          </h3>
          <span className="text-xs font-mono text-[#D4AF37]">
            Всего: {threats.length}
          </span>
        </div>

        <div className="space-y-3 font-mono text-xs">
          {threats.map((threat) => (
            <div
              key={threat.id}
              className="p-3.5 rounded-xl bg-[#0E0304] border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      threat.severity === 'critical'
                        ? 'border-[#FF6B35] bg-[#FF6B35]/20 text-[#FF6B35]'
                        : threat.severity === 'high'
                        ? 'border-[#FFA500]/40 bg-[#FFA500]/10 text-[#FFA500]'
                        : 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]'
                    }`}
                  >
                    {threat.severity.toUpperCase()}
                  </span>

                  <span className="font-bold text-[#E2D9C8]">{threat.title}</span>
                  <span className="text-[#7D7364]">•</span>
                  <span className="text-[#D4AF37]">{threat.category}</span>
                </div>

                <p className="text-[11px] text-[#A89F91] leading-relaxed">
                  {threat.description}
                </p>

                <div className="text-[10px] text-[#7D7364] flex items-center gap-2">
                  <span>Источник: <strong className="text-[#E2D9C8]">{threat.sourceIp}</strong></span>
                  <span>•</span>
                  <span>Обнаружено: {new Date(threat.detectedAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Status & Action */}
              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded border ${
                    threat.status === 'neutralized'
                      ? 'border-[#4CAF50]/40 bg-[#4CAF50]/10 text-[#4CAF50]'
                      : threat.status === 'isolated'
                      ? 'border-[#FFA500]/40 bg-[#FFA500]/10 text-[#FFA500]'
                      : 'border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]'
                  }`}
                >
                  {threat.status === 'neutralized'
                    ? 'НЕЙТРАЛИЗОВАНО'
                    : threat.status === 'isolated'
                    ? 'ИЗОЛИРОВАНО'
                    : 'АКТИВНАЯ УГРОЗА'}
                </span>

                {threat.status !== 'neutralized' && (
                  <button
                    onClick={() => {
                      audioSynth.playTacticalChime('success');
                      onNeutralizeThreat(threat.id);
                    }}
                    className="px-3 py-1 rounded-lg bg-[#4CAF50]/20 border border-[#4CAF50] text-[#4CAF50] hover:bg-[#4CAF50]/30 transition-all cursor-pointer text-xs"
                  >
                    НЕЙТРАЛИЗОВАТЬ
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
