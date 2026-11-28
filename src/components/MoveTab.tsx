import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Wind,
  AlertTriangle,
  Flame,
  HeartPulse,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  MOVE_WEEK_SPLIT,
  MOVE_PHASES,
  STRENGTH_MOVES,
  YOGA_POSES,
} from '../data/planData';
import { playJellyChime } from '../lib/notifications';
import { GlassCard } from './GlassCard';

interface MoveTabProps {
  activeWeek: number;
  smogMode: boolean;
  setSmogMode: (v: boolean) => void;
  winningWeeksCount: number;
}

export const MoveTab: React.FC<MoveTabProps> = ({
  activeWeek,
  smogMode,
  setSmogMode,
  winningWeeksCount,
}) => {
  const [subTab, setSubTab] = useState<'plan' | 'strength' | 'yoga'>('plan');

  // Strength Guided Timer State
  const [strengthIdx, setStrengthIdx] = useState(0);
  const [strengthRound, setStrengthRound] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(STRENGTH_MOVES[0].defaultSeconds);
  const [running, setRunning] = useState(false);

  // Yoga Guided Timer State
  const [yogaIdx, setYogaIdx] = useState(0);
  const [yogaSeconds, setYogaSeconds] = useState(YOGA_POSES[0].seconds);
  const [yogaRunning, setYogaRunning] = useState(false);

  // Vajrasana 5-min Quick Timer
  const [vajraSeconds, setVajraSeconds] = useState(300);
  const [vajraRunning, setVajraRunning] = useState(false);

  const phaseIndex = activeWeek <= 2 ? 0 : activeWeek <= 4 ? 1 : 2;
  const activePhase = MOVE_PHASES[phaseIndex];

  // Strength timer effect
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          playJellyChime(true);
          if (isResting) {
            setIsResting(false);
            setStrengthIdx(0);
            setStrengthRound((r) => Math.min(activePhase.rounds, r + 1));
            return STRENGTH_MOVES[0].defaultSeconds;
          }
          if (strengthIdx < STRENGTH_MOVES.length - 1) {
            const next = strengthIdx + 1;
            setStrengthIdx(next);
            return STRENGTH_MOVES[next].defaultSeconds;
          }
          if (strengthRound < activePhase.rounds) {
            setIsResting(true);
            return 60; // 1 min rest between rounds
          }
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, isResting, strengthIdx, strengthRound, activePhase.rounds]);

  // Yoga timer effect
  useEffect(() => {
    if (!yogaRunning) return;
    const id = setInterval(() => {
      setYogaSeconds((prev) => {
        if (prev <= 1) {
          playJellyChime(true);
          if (yogaIdx < YOGA_POSES.length - 1) {
            const next = yogaIdx + 1;
            setYogaIdx(next);
            return YOGA_POSES[next].seconds;
          }
          setYogaRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [yogaRunning, yogaIdx]);

  // Vajrasana timer effect
  useEffect(() => {
    if (!vajraRunning) return;
    const id = setInterval(() => {
      setVajraSeconds((prev) => {
        if (prev <= 1) {
          playJellyChime(true);
          setVajraRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [vajraRunning]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-4 pb-6">
      {/* Sub-tab Pill Switcher */}
      <div className="glass-panel p-1.5 rounded-2xl grid grid-cols-3 gap-1">
        {(
          [
            ['plan', 'Move Plan'],
            ['strength', 'Strength 15m'],
            ['yoga', 'Yoga 15m'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSubTab(id)}
            className={`relative py-2.5 rounded-xl font-display text-xs font-bold transition ${
              subTab === id ? 'text-white' : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            {subTab === id && (
              <motion.span
                layoutId="moveSubTabPill"
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-terracotta-500 to-sage-500 shadow-glow-amber"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {subTab === 'plan' && (
          <motion.div
            key="plan"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Delhi Smog Mode Card */}
            <GlassCard glow={smogMode ? 'amber' : 'none'} className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-terracotta-500 flex items-center justify-center shrink-0">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                    😷 Delhi Smog Mode (AQI &gt; 300)
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                    {smogMode
                      ? 'Indoor active: Walk inside the house, on the stairs, or follow a 30-min "walk at home" video. Don\'t skip it!'
                      : 'Toggle ON when Delhi AQI crosses 300 to switch to indoor walk-at-home guidance.'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSmogMode(!smogMode)}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition shrink-0 ${
                  smogMode
                    ? 'bg-terracotta-500 text-white shadow-glow-amber'
                    : 'glass-pill text-stone-600 dark:text-stone-300'
                }`}
              >
                {smogMode ? 'ON' : 'OFF'}
              </button>
            </GlassCard>

            {/* Weekly Split Grid */}
            <GlassCard className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                    Tanu&apos;s Move Plan · 5:15–6:00 PM
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    No gym, no equipment · Good shoes, yoga mat, chair & wall
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {MOVE_WEEK_SPLIT.map((d) => (
                  <div
                    key={d.day}
                    className={`rounded-2xl p-2 text-center border ${
                      d.type === 'strength'
                        ? 'bg-amber-500/12 border-terracotta-400/50'
                        : d.type === 'yoga'
                        ? 'bg-sage-500/12 border-sage-400/50'
                        : 'glass-pill'
                    }`}
                  >
                    <div
                      className={`font-display text-[11px] font-extrabold ${
                        d.type === 'strength'
                          ? 'text-terracotta-600 dark:text-terracotta-400'
                          : d.type === 'yoga'
                          ? 'text-sage-600 dark:text-sage-400'
                          : 'text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      {d.day}
                    </div>
                    <div className="text-[9px] text-stone-600 dark:text-stone-300 mt-1 leading-tight font-medium">
                      {d.label}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Build Up Slowly Progression */}
            <GlassCard className="p-4 space-y-2.5">
              <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                📈 Build Up Slowly (Active: Week {activeWeek})
              </div>
              <div className="space-y-2">
                {MOVE_PHASES.map((ph, idx) => (
                  <div
                    key={ph.id}
                    className={`rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs transition ${
                      idx === phaseIndex
                        ? 'bg-gradient-to-r from-terracotta-500/18 to-sage-500/18 ring-1 ring-terracotta-400/60'
                        : 'glass-pill'
                    }`}
                  >
                    <span className="font-display font-extrabold text-stone-900 dark:text-white">
                      {ph.label}
                    </span>
                    <span className="text-stone-600 dark:text-stone-300">{ph.walk}</span>
                    <span className="font-bold text-sage-600 dark:text-sage-400">
                      {ph.steps.toLocaleString()} steps/day
                    </span>
                    <span className="font-bold text-terracotta-600 dark:text-terracotta-400">
                      {ph.strength}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                <strong>What is &quot;brisk&quot;?</strong> You can talk, but you can&apos;t sing. Swing your arms, take longer steps, breathe a little faster.
              </div>
            </GlassCard>

            {/* Gym Readiness + Supplements + Safety */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <GlassCard className="p-4 text-xs space-y-1.5">
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center justify-between">
                  <span>🏋️‍♀️ Gym Unlock</span>
                  <span className="text-sage-600 dark:text-sage-400">{Math.min(4, winningWeeksCount)}/4 wks</span>
                </div>
                <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                  Do this plan at home for 4 weeks first. Once you hit 60+ ticks for 4 weeks in a row, join a gym with a trainer for 3 months or a women&apos;s yoga/Zumba batch!
                </p>
              </GlassCard>

              <GlassCard className="p-4 text-xs space-y-1.5">
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                  💊 Supplements Rule
                </div>
                <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                  Only what the doctor prescribes (thyroid, B12, Vit D, folic acid). No protein powder needed, no fat burners, no ashwagandha or &quot;thyroid herbs&quot; without asking the doctor.
                </p>
              </GlassCard>
            </div>

            <GlassCard glow="rose" className="p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <p className="text-xs text-stone-800 dark:text-stone-100 leading-relaxed">
                <strong>Stop and rest</strong> if you feel chest pain, dizziness, or breathlessness where you can&apos;t talk. On heavy period days, just walk.{' '}
                <strong>If the pregnancy test is positive, stop the strength workout and ask the doctor first.</strong>
              </p>
            </GlassCard>
          </motion.div>
        )}

        {subTab === 'strength' && (
          <motion.div
            key="strength"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Interactive Guided Strength Timer */}
            <GlassCard glow="amber" className="p-5 text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-500/15 text-terracotta-600 dark:text-terracotta-300 text-xs font-bold">
                <Flame className="w-3.5 h-3.5" />
                Mon · Wed · Fri · Round {strengthRound} of {activePhase.rounds}
              </div>
              <h2 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
                {isResting ? 'Rest & Sip Water' : `${STRENGTH_MOVES[strengthIdx].number}. ${STRENGTH_MOVES[strengthIdx].name}`}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 max-w-md mx-auto">
                {isResting
                  ? '1 minute recovery between rounds. Slow & steady!'
                  : STRENGTH_MOVES[strengthIdx].cue}
              </p>
              <div className="font-display text-5xl font-extrabold bg-gradient-to-r from-terracotta-500 to-sage-500 bg-clip-text text-transparent">
                {fmt(secondsLeft)}
              </div>
              <div className="flex items-center justify-center gap-3 pt-1">
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-terracotta-500 to-amber-500 text-white font-display font-bold text-sm shadow-glow-amber"
                >
                  {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {running ? 'Pause' : 'Start Timer'}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setRunning(false);
                    setIsResting(false);
                    setStrengthIdx(0);
                    setStrengthRound(1);
                    setSecondsLeft(STRENGTH_MOVES[0].defaultSeconds);
                  }}
                  className="p-3 rounded-2xl glass-pill text-stone-600 dark:text-stone-300"
                >
                  <RotateCcw className="w-4 h-4" />
                </motion.button>
              </div>
            </GlassCard>

            {/* All 7 Strength Moves */}
            <div className="space-y-2">
              {STRENGTH_MOVES.map((m, idx) => {
                const target =
                  phaseIndex === 0 ? m.wk1_2 : phaseIndex === 1 ? m.wk3_4 : m.wk5_8;
                const active = !isResting && strengthIdx === idx;
                return (
                  <button
                    key={m.number}
                    onClick={() => {
                      setIsResting(false);
                      setStrengthIdx(idx);
                      setSecondsLeft(m.defaultSeconds);
                    }}
                    className={`w-full text-left glass-panel rounded-2xl p-3.5 flex items-center gap-3 transition ${
                      active ? 'ring-1.5 ring-terracotta-400 shadow-glow-amber' : ''
                    }`}
                  >
                    <span className="w-8 h-8 rounded-full bg-terracotta-500 text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                      {m.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                        {m.name}
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400">{m.cue}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-terracotta-700 dark:text-terracotta-300 text-xs font-extrabold shrink-0">
                      {target}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {subTab === 'yoga' && (
          <motion.div
            key="yoga"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Guided Yoga & Breathing Pacer */}
            <GlassCard glow="sage" className="p-5 text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-500/15 text-sage-600 dark:text-sage-300 text-xs font-bold">
                <HeartPulse className="w-3.5 h-3.5" />
                Tue · Thu · Sat · Good for hormones & sleep
              </div>

              {/* Breathing Halo Orb */}
              <div className="relative h-24 flex items-center justify-center">
                <motion.div
                  animate={
                    yogaRunning
                      ? { scale: [0.82, 1.18, 0.82], opacity: [0.55, 0.95, 0.55] }
                      : { scale: 1, opacity: 0.7 }
                  }
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-sage-400/60 to-emerald-500/40 blur-sm flex items-center justify-center"
                />
                <span className="absolute font-display text-3xl font-extrabold text-stone-900 dark:text-white">
                  {fmt(yogaSeconds)}
                </span>
              </div>

              <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white">
                {YOGA_POSES[yogaIdx].number}. {YOGA_POSES[yogaIdx].name}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 max-w-md mx-auto">
                {YOGA_POSES[yogaIdx].cue}
              </p>

              <div className="flex items-center justify-center gap-3">
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setYogaRunning((r) => !r)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-500 to-emerald-600 text-white font-display font-bold text-sm shadow-glow-sage"
                >
                  {yogaRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {yogaRunning ? 'Pause Flow' : 'Start Yoga'}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setYogaRunning(false);
                    setYogaIdx(0);
                    setYogaSeconds(YOGA_POSES[0].seconds);
                  }}
                  className="p-3 rounded-2xl glass-pill text-stone-600 dark:text-stone-300"
                >
                  <RotateCcw className="w-4 h-4" />
                </motion.button>
              </div>
            </GlassCard>

            {/* All 6 Yoga Poses */}
            <div className="space-y-2">
              {YOGA_POSES.map((p, idx) => (
                <button
                  key={p.number}
                  onClick={() => {
                    setYogaIdx(idx);
                    setYogaSeconds(p.seconds);
                  }}
                  className={`w-full text-left glass-panel rounded-2xl p-3.5 flex items-center gap-3 transition ${
                    yogaIdx === idx ? 'ring-1.5 ring-sage-400 shadow-glow-sage' : ''
                  }`}
                >
                  <span className="w-8 h-8 rounded-full bg-sage-500 text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                    {p.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                      {p.name}
                    </div>
                    <p className="text-xs text-stone-500 dark:text-stone-400">{p.cue}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-sage-500/15 text-sage-700 dark:text-sage-300 text-xs font-extrabold shrink-0">
                    {p.durationLabel}
                  </span>
                </button>
              ))}
            </div>

            {/* After-Dinner 5-Min Vajrasana Quick Timer */}
            <GlassCard className="p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-sage-500" /> After-Dinner Vajrasana (5 min)
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Sit on your heels while chatting — helps digestion.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-display font-extrabold text-sm text-sage-600 dark:text-sage-400">
                  {fmt(vajraSeconds)}
                </span>
                <button
                  onClick={() => setVajraRunning((r) => !r)}
                  className="px-3 py-1.5 rounded-xl bg-sage-500 text-white text-xs font-bold shadow-glow-sage"
                >
                  {vajraRunning ? 'Pause' : vajraSeconds === 0 ? 'Done' : 'Start'}
                </button>
                {vajraSeconds < 300 && (
                  <button
                    onClick={() => {
                      setVajraRunning(false);
                      setVajraSeconds(300);
                    }}
                    className="p-1.5 rounded-xl glass-pill text-stone-500"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </GlassCard>

            <p className="text-[11px] text-center text-stone-500 dark:text-stone-400 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-sage-500" />
              Shyam&apos;s job: be the after-dinner walk partner and check the tick sheet on Sundays.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
