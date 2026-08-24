import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Sparkles, Volume2, VolumeX, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';
import confetti from 'canvas-confetti';

interface CinematicCutsceneProps {
  onComplete: () => void;
  isPrologue?: boolean;
}

export const CinematicCutscene: React.FC<CinematicCutsceneProps> = ({ onComplete, isPrologue = false }) => {
  const [step, setStep] = useState(0);
  const [soundActive, setSoundActive] = useState(false);

  useEffect(() => {
    // Stage timer transitions
    const timer1 = setTimeout(() => setStep(1), 1800);
    const timer2 = setTimeout(() => setStep(2), 4800);
    const timer3 = setTimeout(() => setStep(3), 8500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleToggleSound = () => {
    const newState = audioSynth.toggleAmbiance();
    setSoundActive(newState);
    if (newState) {
      audioSynth.playTacticalChime('surge');
    }
  };

  const handleFinish = () => {
    audioSynth.playTacticalChime('success');
    try {
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B35', '#D4AF37', '#FFA500'],
        disableForReducedMotion: true,
      });
    } catch (e) {
      // ignore
    }
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040404] text-[#E2D9C8] overflow-hidden select-none"
    >
      {/* Radial burgundy core background */}
      <div className="absolute inset-0 bg-prometheus-radial opacity-90 pointer-events-none" />

      {/* Subtle glowing ring overlay */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[600px] h-[600px] rounded-full bg-radial from-[#FF6B35]/15 via-[#2A0508]/40 to-transparent blur-3xl pointer-events-none"
      />

      {/* Top right quick controls */}
      <div className="absolute top-6 right-6 flex items-center gap-3 z-20">
        <button
          onClick={handleToggleSound}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#0E0304]/80 text-xs font-mono text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
          title="Включить / выключить звуковой ландшафт"
        >
          {soundActive ? <Volume2 className="w-3.5 h-3.5 text-[#FF6B35]" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{soundActive ? 'ЭМБИЕНТ: ВКЛ' : 'ЗВУК'}</span>
        </button>

        <button
          onClick={handleFinish}
          className="px-4 py-1.5 rounded-full border border-[#FF6B35]/40 bg-[#1A0507]/90 text-xs font-mono text-[#E2D9C8] hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] transition-all cursor-pointer flex items-center gap-1.5"
        >
          <span>ПРОПУСТИТЬ</span>
          <ArrowRight className="w-3 h-3 text-[#FF6B35]" />
        </button>
      </div>

      {/* Main Cutscene Stage */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Animated Central Monumental Infinity Glyph */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="relative mb-6"
        >
          <div className="relative flex items-center justify-center">
            {/* Pulsing Aura */}
            <div className="absolute w-32 h-32 rounded-full bg-[#FF6B35]/20 blur-2xl animate-flame-pulse" />
            
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#2A0508]/80 to-[#040404]/90 flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.25)] relative overflow-hidden backdrop-blur-md">
              <div className="absolute inset-0 bg-[radial-gradient(#FF6B35_1px,transparent_1px)] [background-size:12px_12px] opacity-25" />
              
              <span className="text-5xl sm:text-6xl font-cinzel text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FF6B35] to-[#E2C372] drop-shadow-[0_0_20px_rgba(255,107,53,0.8)] select-none">
                ∞
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#D4AF37]/80 uppercase">
              PROMETHEUS INFINITY
            </span>
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>
        </motion.div>

        {/* Narrative Flow Text */}
        <div className="min-h-[140px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-2xl sm:text-4xl font-cinzel font-bold tracking-wider text-[#F2ECE1] mb-2">
                  ИНИЦИАЛИЗАЦИЯ ЯДРА
                </h2>
                <p className="text-sm sm:text-base font-cormorant italic text-[#D4AF37]/90 tracking-wide">
                  «Прометей — это цивилизация, а не приложение. Infinity — ядро мира.»
                </p>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-2xl sm:text-4xl font-cinzel font-bold tracking-wider text-[#FF6B35] mb-2 flex items-center justify-center gap-2">
                  <Flame className="w-6 h-6 text-[#FF6B35] animate-flicker" />
                  ПЕРВОРОДНЫЙ ОГОНЬ
                </h2>
                <p className="text-sm sm:text-base font-cormorant text-[#E2D9C8]/90 max-w-xl mx-auto">
                  Синхронизация тактических отрядов: <span className="text-[#D4AF37] font-semibold">Mist-Squad</span>, <span className="text-[#D4AF37] font-semibold">SHADOW</span>, <span className="text-[#D4AF37] font-semibold">WATERFALL</span>, <span className="text-[#D4AF37] font-semibold">FORECAST</span>.
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-2xl sm:text-4xl font-cinzel font-bold tracking-wider text-[#D4AF37] mb-2 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
                  A2A v3 SECURITY & ZERO-TRUST
                </h2>
                <p className="text-sm sm:text-base font-cormorant text-[#E2D9C8]/90 max-w-xl mx-auto">
                  Криптографическая изоляция, защита от инъекций и автономная мульти-модельная маршрутизация активированы.
                </p>
              </motion.div>
            )}

            {step >= 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <h2 className="text-2xl sm:text-4xl font-cinzel font-bold tracking-wider text-[#F5E6CC]">
                  ТЕРМИНАЛ ГОТОВ К РАБОТЕ
                </h2>
                <p className="text-sm sm:text-base font-cormorant italic text-[#D4AF37]/90">
                  Добро пожаловать в командный центр PRM-Orchestrator.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Enter Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8"
        >
          <button
            onClick={handleFinish}
            className="group relative px-8 py-3.5 rounded-xl border border-[#D4AF37]/60 bg-gradient-to-r from-[#2A0508] via-[#1A0406] to-[#2A0508] text-[#F5E6CC] font-cinzel font-semibold tracking-wider hover:border-[#FF6B35] hover:shadow-[0_0_30px_rgba(255,107,53,0.45)] transition-all duration-300 cursor-pointer overflow-hidden flex items-center gap-3"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF6B35]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <Sparkles className="w-4 h-4 text-[#FF6B35] group-hover:rotate-12 transition-transform" />
            <span>ВОЙТИ В ПАНЕЛЬ ОРКЕСТРАТОРА</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Operational spec badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-[#D4AF37]/70"
        >
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#FF6B35]" />
            ДВИЖОК: MULTI-MODEL ROUTER
          </span>
          <span className="text-[#3A1014]">•</span>
          <span>ПАМЯТЬ: REDIS + FIRESTORE + CHROMA</span>
          <span className="text-[#3A1014]">•</span>
          <span>ПРОТОКОЛ: A2A v3 / ED25519</span>
        </motion.div>
      </div>
    </motion.div>
  );
};
