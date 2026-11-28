import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  BellOff,
  Edit3,
  Plus,
  Trash2,
  RotateCcw,
  Droplets,
  Footprints,
  Milk,
  ShieldCheck,
  Clock,
  Sparkles,
  Check,
  X,
} from 'lucide-react';
import { DEFAULT_ROUTINE, type RoutineItem } from '../data/planData';
import { JellyCheckbox } from './JellyCheckbox';
import { GlassCard } from './GlassCard';

interface DailyLogState {
  completedIds: string[];
  waterBottles: number;
  dairyServings: number;
  steps: number;
  noFriedMaida: boolean;
  thyroidTakenAt: number | null;
}

interface RoutineTabProps {
  routine: RoutineItem[];
  setRoutine: React.Dispatch<React.SetStateAction<RoutineItem[]>>;
  todayLog: DailyLogState;
  setTodayLog: (updater: (prev: DailyLogState) => DailyLogState) => void;
  onSyncReminders: (items: RoutineItem[]) => void;
}

export const RoutineTab: React.FC<RoutineTabProps> = ({
  routine,
  setRoutine,
  todayLog,
  setTodayLog,
  onSyncReminders,
}) => {
  const [editMode, setEditMode] = useState(false);
  const [editingItem, setEditingItem] = useState<RoutineItem | null>(null);
  const [nowTs, setNowTs] = useState(Date.now());
  const [stepsInput, setStepsInput] = useState(String(todayLog.steps || ''));

  useEffect(() => {
    setStepsInput(String(todayLog.steps || ''));
  }, [todayLog.steps]);

  // Live 1-second ticker for Thyroid 60-minute fasting countdown
  useEffect(() => {
    if (!todayLog.thyroidTakenAt) return;
    const id = setInterval(() => setNowTs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [todayLog.thyroidTakenAt]);

  const completedCount = routine.filter((r) => todayLog.completedIds.includes(r.id)).length;
  const progressPct = routine.length > 0 ? Math.round((completedCount / routine.length) * 100) : 0;

  const thyroidRemainingMs = todayLog.thyroidTakenAt
    ? Math.max(0, todayLog.thyroidTakenAt + 60 * 60 * 1000 - nowTs)
    : 0;
  const thyroidMins = Math.floor(thyroidRemainingMs / 60000);
  const thyroidSecs = Math.floor((thyroidRemainingMs % 60000) / 1000);

  const toggleItem = (item: RoutineItem) => {
    setTodayLog((prev) => {
      const exists = prev.completedIds.includes(item.id);
      const nextIds = exists
        ? prev.completedIds.filter((id) => id !== item.id)
        : [...prev.completedIds, item.id];

      let nextThyroid = prev.thyroidTakenAt;
      if (item.isThyroid) {
        nextThyroid = exists ? null : Date.now();
      }
      return { ...prev, completedIds: nextIds, thyroidTakenAt: nextThyroid };
    });
  };

  const toggleReminder = (id: string) => {
    const updated = routine.map((item) =>
      item.id === id ? { ...item, reminderEnabled: !item.reminderEnabled } : item
    );
    setRoutine(updated);
    onSyncReminders(updated);
  };

  const saveEditItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    const exists = routine.some((r) => r.id === editingItem.id);
    const updated = exists
      ? routine.map((r) => (r.id === editingItem.id ? editingItem : r))
      : [...routine, editingItem];
    setRoutine(updated);
    onSyncReminders(updated);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    const updated = routine.filter((r) => r.id !== id);
    setRoutine(updated);
    onSyncReminders(updated);
  };

  const resetRoutine = () => {
    setRoutine(DEFAULT_ROUTINE);
    onSyncReminders(DEFAULT_ROUTINE);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Hero Progress Glass Card */}
      <GlassCard glow="amber" className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-terracotta-500/15 text-terracotta-600 dark:text-terracotta-400 text-[11px] font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Same time every day · Tick it off
            </div>
            <h2 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              My Daily Routine
            </h2>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              {completedCount} of {routine.length} steps glowing today
            </p>
          </div>

          {/* Luminous Circular Progress Gauge */}
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="33"
                stroke="currentColor"
                strokeWidth="7"
                fill="none"
                className="text-stone-200/80 dark:text-white/10"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="33"
                stroke="url(#tanuRingGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={2 * Math.PI * 33}
                animate={{
                  strokeDashoffset: 2 * Math.PI * 33 * (1 - progressPct / 100),
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              />
              <defs>
                <linearGradient id="tanuRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F6A366" />
                  <stop offset="100%" stopColor="#3D7A56" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                {progressPct}%
              </span>
            </div>
          </div>
        </div>

        {/* 4 Interactive Daily KPI Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
          {/* 3L Water Tapper */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              setTodayLog((p) => ({ ...p, waterBottles: (p.waterBottles + 1) % 4 }))
            }
            className="glass-pill rounded-2xl p-2.5 text-left transition hover:shadow-glow-sage"
          >
            <div className="flex items-center justify-between">
              <Droplets className="w-4 h-4 text-sky-500" />
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                {todayLog.waterBottles}/3 L
              </span>
            </div>
            <div className="mt-1.5 flex gap-1">
              {[1, 2, 3].map((b) => (
                <div
                  key={b}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    todayLog.waterBottles >= b
                      ? 'bg-gradient-to-r from-sky-400 to-cyan-500 shadow-[0_0_8px_rgba(56,189,248,0.7)]'
                      : 'bg-stone-300/60 dark:bg-white/10'
                  }`}
                />
              ))}
            </div>
            <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
              Tap per 1L bottle
            </div>
          </motion.button>

          {/* 3x Dairy Tapper */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              setTodayLog((p) => ({ ...p, dairyServings: (p.dairyServings + 1) % 4 }))
            }
            className="glass-pill rounded-2xl p-2.5 text-left transition hover:shadow-glow-amber"
          >
            <div className="flex items-center justify-between">
              <Milk className="w-4 h-4 text-amber-500" />
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                {todayLog.dairyServings}/3× B12
              </span>
            </div>
            <div className="mt-1.5 flex gap-1">
              {[1, 2, 3].map((d) => (
                <div
                  key={d}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    todayLog.dairyServings >= d
                      ? 'bg-gradient-to-r from-amber-400 to-terracotta-500 shadow-[0_0_8px_rgba(245,158,11,0.7)]'
                      : 'bg-stone-300/60 dark:bg-white/10'
                  }`}
                />
              ))}
            </div>
            <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
              Milk · curd · chaas
            </div>
          </motion.button>

          {/* Steps Logger */}
          <div className="glass-pill rounded-2xl p-2.5">
            <div className="flex items-center justify-between">
              <Footprints className="w-4 h-4 text-sage-500" />
              <span className="text-[10px] font-bold text-sage-600 dark:text-sage-400">
                7,000+ goal
              </span>
            </div>
            <input
              type="number"
              inputMode="numeric"
              value={stepsInput}
              onChange={(e) => {
                setStepsInput(e.target.value);
                const val = parseInt(e.target.value, 10);
                setTodayLog((p) => ({ ...p, steps: Number.isNaN(val) ? 0 : val }));
              }}
              placeholder="Steps..."
              className="mt-1 w-full bg-transparent font-display text-sm font-bold text-stone-900 dark:text-white focus:outline-none placeholder:text-stone-400"
            />
            <div className="text-[11px] text-stone-500 dark:text-stone-400">Steps today</div>
          </div>

          {/* 0 Fried / Maida Toggle */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              setTodayLog((p) => ({ ...p, noFriedMaida: !p.noFriedMaida }))
            }
            className={`rounded-2xl p-2.5 text-left transition border ${
              todayLog.noFriedMaida
                ? 'bg-sage-500/15 border-sage-400/50 shadow-glow-sage'
                : 'glass-pill border-rose-300/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <ShieldCheck
                className={`w-4 h-4 ${
                  todayLog.noFriedMaida ? 'text-sage-500' : 'text-rose-400'
                }`}
              />
              <span className="text-[11px] font-bold text-stone-800 dark:text-white">
                {todayLog.noFriedMaida ? '0 Fried ✓' : 'Slipped'}
              </span>
            </div>
            <div className="text-[11px] text-stone-600 dark:text-stone-300 mt-2">
              {todayLog.noFriedMaida ? 'Clean Satvic day' : 'Back on next meal'}
            </div>
          </motion.button>
        </div>
      </GlassCard>

      {/* Thyroid 60-Min Fasting Countdown Banner */}
      <AnimatePresence>
        {todayLog.thyroidTakenAt && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
          >
            <GlassCard
              glow={thyroidRemainingMs > 0 ? 'amber' : 'sage'}
              className="p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-terracotta-400 to-amber-500 text-white flex items-center justify-center shadow-glow-amber">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
                    Thyroid 1-Hour Window
                  </div>
                  <div className="text-sm font-semibold text-stone-800 dark:text-stone-100">
                    {thyroidRemainingMs > 0
                      ? `Wait ${String(thyroidMins).padStart(2, '0')}:${String(thyroidSecs).padStart(2, '0')} before tea, milk or food`
                      : '1 hour complete! Safe for 9:00 AM breakfast with Shyam 🍳'}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setTodayLog((p) => ({ ...p, thyroidTakenAt: null }))}
                className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-white"
                title="Dismiss timer"
              >
                <X className="w-4 h-4" />
              </button>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toolbar: Edit Routine / Add / Reset */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
          Tap any checkbox for jelly glow · Tap 🔔 for reminders
        </span>
        <div className="flex items-center gap-2">
          {editMode && (
            <>
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() =>
                  setEditingItem({
                    id: `custom_${Date.now()}`,
                    timeLabel: '7:30 PM',
                    notifyTime: '19:30',
                    emoji: '✨',
                    title: '',
                    subtitle: '',
                    reminderEnabled: true,
                    category: 'routine' as RoutineItem['category'],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sage-500 text-white text-xs font-semibold shadow-glow-sage"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={resetRoutine}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-stone-600 dark:text-stone-300"
                title="Reset to PDF default routine"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </motion.button>
            </>
          )}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setEditMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
              editMode
                ? 'bg-terracotta-500 text-white shadow-glow-amber'
                : 'glass-pill text-stone-700 dark:text-stone-200'
            }`}
          >
            {editMode ? <Check className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            {editMode ? 'Done Editing' : 'Edit Routine'}
          </motion.button>
        </div>
      </div>

      {/* Routine Timeline Cards */}
      <div className="space-y-2.5">
        {routine.map((item, idx) => {
          const isDone = todayLog.completedIds.includes(item.id);
          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.35) }}
            >
              <div
                onClick={() => !editMode && toggleItem(item)}
                className={`glass-panel relative rounded-[22px] p-3.5 flex items-center gap-3.5 transition-all duration-300 cursor-pointer ${
                  item.highlighted && !isDone
                    ? 'ring-1.5 ring-terracotta-400/75 shadow-glow-amber bg-gradient-to-r from-amber-50/85 via-white/75 to-orange-50/75 dark:from-terracotta-500/15 dark:via-white/5 dark:to-amber-500/10'
                    : ''
                } ${
                  isDone
                    ? 'ring-1 ring-sage-400/50 bg-sage-50/65 dark:bg-sage-500/10'
                    : 'hover:translate-x-0.5'
                }`}
              >
                {/* Time Badge */}
                <div className="w-[74px] shrink-0">
                  <div
                    className={`font-display text-xs font-extrabold leading-tight ${
                      item.highlighted
                        ? 'text-terracotta-600 dark:text-terracotta-400'
                        : 'text-stone-800 dark:text-stone-200'
                    }`}
                  >
                    {item.timeLabel}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleReminder(item.id);
                    }}
                    className={`mt-1 inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full transition ${
                      item.reminderEnabled
                        ? 'bg-terracotta-500/15 text-terracotta-600 dark:text-terracotta-300'
                        : 'bg-stone-200/70 dark:bg-white/10 text-stone-400'
                    }`}
                    title={item.reminderEnabled ? 'Reminder ON' : 'Reminder OFF'}
                  >
                    {item.reminderEnabled ? (
                      <Bell className="w-2.5 h-2.5" />
                    ) : (
                      <BellOff className="w-2.5 h-2.5" />
                    )}
                    {item.notifyTime}
                  </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-sm font-bold leading-snug transition-all ${
                      isDone
                        ? 'line-through text-stone-400 dark:text-stone-500'
                        : 'text-stone-900 dark:text-white'
                    }`}
                  >
                    <span className="mr-1.5">{item.emoji}</span>
                    {item.title}
                  </div>
                  {item.subtitle && (
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 leading-relaxed">
                      {item.subtitle}
                    </p>
                  )}
                </div>

                {/* Right Controls: Edit/Delete OR JellyCheckbox */}
                {editMode ? (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingItem(item);
                      }}
                      className="p-2 rounded-xl bg-amber-500/15 text-terracotta-600 dark:text-terracotta-400"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteItem(item.id);
                      }}
                      className="p-2 rounded-xl bg-rose-500/15 text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <JellyCheckbox
                    checked={isDone}
                    onChange={() => toggleItem(item)}
                    accent={item.highlighted ? 'amber' : 'sage'}
                    ariaLabel={`Mark ${item.title} complete`}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Note */}
      <p className="text-[11px] text-center text-stone-500 dark:text-stone-400 px-4">
        * Thyroid tablet only after the doctor prescribes it. Follow the doctor&apos;s timing.
      </p>

      {/* Edit / Add Routine Item Modal */}
      <AnimatePresence>
        {editingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-end sm:items-center justify-center p-4"
            onClick={() => setEditingItem(null)}
          >
            <motion.form
              initial={{ y: 40, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 40, scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={saveEditItem}
              className="glass-panel w-full max-w-md rounded-[28px] p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                  Edit Routine Step
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="p-1.5 rounded-full glass-pill text-stone-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-stone-500 uppercase">Emoji</label>
                  <input
                    value={editingItem.emoji}
                    onChange={(e) => setEditingItem({ ...editingItem, emoji: e.target.value })}
                    className="mt-1 w-full rounded-xl px-3 py-2 glass-pill text-center text-lg"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-stone-500 uppercase">Label</label>
                  <input
                    value={editingItem.timeLabel}
                    onChange={(e) => setEditingItem({ ...editingItem, timeLabel: e.target.value })}
                    placeholder="9:00 AM"
                    className="mt-1 w-full rounded-xl px-3 py-2 glass-pill text-sm font-semibold text-stone-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-stone-500 uppercase">Alert</label>
                  <input
                    type="time"
                    value={editingItem.notifyTime}
                    onChange={(e) => setEditingItem({ ...editingItem, notifyTime: e.target.value })}
                    className="mt-1 w-full rounded-xl px-2 py-2 glass-pill text-sm font-semibold text-stone-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-500 uppercase">Title</label>
                <input
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="What to do..."
                  className="mt-1 w-full rounded-xl px-3.5 py-2.5 glass-pill text-sm font-semibold text-stone-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-stone-500 uppercase">Helpful Tip</label>
                <textarea
                  rows={2}
                  value={editingItem.subtitle}
                  onChange={(e) => setEditingItem({ ...editingItem, subtitle: e.target.value })}
                  placeholder="Optional reminder note..."
                  className="mt-1 w-full rounded-xl px-3.5 py-2 glass-pill text-sm text-stone-800 dark:text-stone-100"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 dark:text-stone-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingItem.highlighted)}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, highlighted: e.target.checked })
                    }
                    className="rounded accent-terracotta-500 w-4 h-4"
                  />
                  Amber Glow Highlight
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 dark:text-stone-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.reminderEnabled}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, reminderEnabled: e.target.checked })
                    }
                    className="rounded accent-sage-500 w-4 h-4"
                  />
                  Notification ON
                </label>
              </div>

              <motion.button
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-terracotta-500 to-sage-500 text-white font-display font-bold text-sm shadow-glow-amber"
              >
                Save Routine Step
              </motion.button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
