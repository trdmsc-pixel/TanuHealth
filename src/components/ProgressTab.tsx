import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Calendar, Camera, TrendingDown, HeartHandshake, Sparkles } from 'lucide-react';
import {
  WEEKLY_HABITS,
  DAYS_OF_WEEK,
  EIGHT_WEEKS,
  HONEST_TRUTHS,
} from '../data/planData';
import { JellyCheckbox } from './JellyCheckbox';
import { GlassCard } from './GlassCard';

export interface WeekRecord {
  ticks: Record<string, Record<string, boolean>>; // habitId -> day -> bool
  steps: Record<string, string>; // day -> steps string
  weight: string;
  waist: string;
  energy: number;
  wentWell: string;
  fixNextWeek: string;
}

export interface PhotoProgress {
  startFront?: string;
  startSide?: string;
  endFront?: string;
  endSide?: string;
}

interface ProgressTabProps {
  activeWeek: number;
  setActiveWeek: (w: number) => void;
  weekRecords: Record<number, WeekRecord>;
  setWeekRecords: React.Dispatch<React.SetStateAction<Record<number, WeekRecord>>>;
  photos: PhotoProgress;
  setPhotos: React.Dispatch<React.SetStateAction<PhotoProgress>>;
}

const emptyWeek = (): WeekRecord => ({
  ticks: {},
  steps: {},
  weight: '',
  waist: '',
  energy: 7,
  wentWell: '',
  fixNextWeek: '',
});

export function countWeekTicks(rec?: WeekRecord): number {
  if (!rec) return 0;
  let total = 0;
  Object.values(rec.ticks).forEach((dayMap) => {
    Object.values(dayMap).forEach((v) => {
      if (v) total += 1;
    });
  });
  return total;
}

export const ProgressTab: React.FC<ProgressTabProps> = ({
  activeWeek,
  setActiveWeek,
  weekRecords,
  setWeekRecords,
  photos,
  setPhotos,
}) => {
  const [subTab, setSubTab] = useState<'weekly' | 'eightweek'>('weekly');
  const currentWeekNum = Math.max(1, Math.min(8, activeWeek));
  const rec = weekRecords[currentWeekNum] || emptyWeek();
  const totalTicks = countWeekTicks(rec);
  const isWinningWeek = totalTicks >= 62;

  const updateWeek = (weekNum: number, updater: (prev: WeekRecord) => WeekRecord) => {
    setWeekRecords((prev) => ({
      ...prev,
      [weekNum]: updater(prev[weekNum] || emptyWeek()),
    }));
  };

  const toggleHabit = (habitId: string, day: string) => {
    updateWeek(currentWeekNum, (prev) => ({
      ...prev,
      ticks: {
        ...prev.ticks,
        [habitId]: {
          ...(prev.ticks[habitId] || {}),
          [day]: !prev.ticks[habitId]?.[day],
        },
      },
    }));
  };

  const handlePhotoUpload = (slot: keyof PhotoProgress, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotos((p) => ({ ...p, [slot]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Build SVG Weight trend points
  const weightPoints = EIGHT_WEEKS.map((w) => {
    const val = parseFloat(weekRecords[w.week]?.weight || '');
    return { week: w.week, label: w.displayDate, val: Number.isNaN(val) ? null : val };
  }).filter((p): p is { week: number; label: string; val: number } => p.val !== null);

  return (
    <div className="space-y-4 pb-6">
      {/* Sliding Sub-Tab Pill */}
      <div className="glass-panel p-1.5 rounded-2xl grid grid-cols-2 gap-1.5">
        {[
          { id: 'weekly', label: 'Weekly Tick Sheet' },
          { id: 'eightweek', label: '8-Week Progress' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id as 'weekly' | 'eightweek')}
            className={`relative py-2.5 rounded-xl font-display text-xs font-bold transition ${
              subTab === tab.id
                ? 'text-white'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            {subTab === tab.id && (
              <motion.span
                layoutId="progressSubTabPill"
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-terracotta-500 to-sage-500 shadow-glow-amber"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {subTab === 'weekly' ? (
          <motion.div
            key="weekly"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Week Selector + Winning Week Gauge */}
            <GlassCard glow={isWinningWeek ? 'sage' : 'amber'} className="p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white">
                    Week {currentWeekNum} Tick Sheet
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Sunday check: {EIGHT_WEEKS[currentWeekNum]?.displayDate} · 62+ ticks = a winning week
                  </p>
                </div>
                <div
                  className={`px-3 py-1.5 rounded-full font-display text-xs font-extrabold flex items-center gap-1.5 ${
                    isWinningWeek
                      ? 'bg-sage-500 text-white shadow-glow-sage'
                      : 'bg-stone-900 dark:bg-white/15 text-white'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  {totalTicks} / 77
                </div>
              </div>

              {/* Horizontal Week Pills */}
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((w) => {
                  const wt = countWeekTicks(weekRecords[w]);
                  return (
                    <button
                      key={w}
                      onClick={() => setActiveWeek(w)}
                      className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        currentWeekNum === w
                          ? 'bg-terracotta-500 text-white shadow-glow-amber'
                          : 'glass-pill text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      Wk {w} {wt >= 62 ? '🏆' : ''}
                    </button>
                  );
                })}
              </div>

              {/* Animated Glow Bar */}
              <div className="mt-3 h-2.5 rounded-full bg-stone-200/80 dark:bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: `${Math.min(100, Math.round((totalTicks / 77) * 100))}%` }}
                  transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                  className="h-full rounded-full bg-gradient-to-r from-terracotta-400 via-amber-400 to-sage-500"
                />
              </div>
            </GlassCard>

            {/* 12-Habit Mon-Sun Matrix */}
            <GlassCard className="p-3 overflow-x-auto">
              <table className="w-full min-w-[540px] border-separate border-spacing-y-1.5">
                <thead>
                  <tr className="text-[11px] font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="text-left pl-2 pb-1">Daily Habit</th>
                    {DAYS_OF_WEEK.map((d) => (
                      <th key={d} className="text-center pb-1 w-10">
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {WEEKLY_HABITS.map((habit) => (
                    <tr
                      key={habit.id}
                      className="bg-white/50 dark:bg-white/5 rounded-2xl"
                    >
                      <td className="py-2 pl-2.5 pr-2 rounded-l-xl">
                        <div className="text-xs font-bold text-stone-900 dark:text-white leading-tight">
                          <span className="mr-1.5">{habit.emoji}</span>
                          {habit.label}
                        </div>
                        {habit.detail && (
                          <div className="text-[10px] text-stone-500 dark:text-stone-400">
                            {habit.detail}
                          </div>
                        )}
                      </td>
                      {DAYS_OF_WEEK.map((day) => (
                        <td key={day} className="text-center py-1.5 last:rounded-r-xl">
                          <JellyCheckbox
                            size="sm"
                            checked={Boolean(rec.ticks[habit.id]?.[day])}
                            onChange={() => toggleHabit(habit.id, day)}
                            ariaLabel={`${habit.label} ${day}`}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                  {/* Steps Row */}
                  <tr className="bg-amber-50/70 dark:bg-terracotta-500/10">
                    <td className="py-2 pl-2.5 pr-2 rounded-l-xl">
                      <div className="text-xs font-bold text-stone-900 dark:text-white">
                        👣 Steps today
                      </div>
                      <div className="text-[10px] text-stone-500 dark:text-stone-400">
                        write the number
                      </div>
                    </td>
                    {DAYS_OF_WEEK.map((day) => (
                      <td key={day} className="px-1 py-1.5 last:rounded-r-xl">
                        <input
                          type="number"
                          inputMode="numeric"
                          value={rec.steps[day] || ''}
                          onChange={(e) =>
                            updateWeek(currentWeekNum, (prev) => ({
                              ...prev,
                              steps: { ...prev.steps, [day]: e.target.value },
                            }))
                          }
                          placeholder="—"
                          className="w-11 text-center text-[11px] font-bold py-1 rounded-lg bg-white/75 dark:bg-white/10 text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-terracotta-400"
                        />
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </GlassCard>

            {/* Sunday Morning Check + Weekly Reflection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <GlassCard className="p-4 space-y-3">
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
                  📏 Sunday Morning Check
                </div>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 -mt-2">
                  Before tea, after the toilet.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-stone-500">Weight (kg)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={rec.weight}
                      onChange={(e) =>
                        updateWeek(currentWeekNum, (p) => ({ ...p, weight: e.target.value }))
                      }
                      placeholder="e.g. 61.5"
                      className="mt-1 w-full rounded-xl px-3 py-2 glass-pill text-sm font-bold text-stone-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-stone-500">Waist at navel (cm)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={rec.waist}
                      onChange={(e) =>
                        updateWeek(currentWeekNum, (p) => ({ ...p, waist: e.target.value }))
                      }
                      placeholder="e.g. 84"
                      className="mt-1 w-full rounded-xl px-3 py-2 glass-pill text-sm font-bold text-stone-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-stone-500">
                    <span>Energy (1–10)</span>
                    <span className="text-terracotta-600 dark:text-terracotta-400 font-extrabold">
                      {rec.energy} / 10
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={rec.energy}
                    onChange={(e) =>
                      updateWeek(currentWeekNum, (p) => ({
                        ...p,
                        energy: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-terracotta-500 mt-1"
                  />
                </div>
              </GlassCard>

              <GlassCard className="p-4 space-y-3">
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
                  ⭐ This Week Reflection
                </div>
                <div>
                  <label className="text-[11px] font-bold text-stone-500">One thing that went well</label>
                  <input
                    value={rec.wentWell}
                    onChange={(e) =>
                      updateWeek(currentWeekNum, (p) => ({ ...p, wentWell: e.target.value }))
                    }
                    placeholder="Celebration note..."
                    className="mt-1 w-full rounded-xl px-3 py-2 glass-pill text-xs font-medium text-stone-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-stone-500">One thing to fix next week</label>
                  <input
                    value={rec.fixNextWeek}
                    onChange={(e) =>
                      updateWeek(currentWeekNum, (p) => ({ ...p, fixNextWeek: e.target.value }))
                    }
                    placeholder="Tiny adjustment..."
                    className="mt-1 w-full rounded-xl px-3 py-2 glass-pill text-xs font-medium text-stone-900 dark:text-white"
                  />
                </div>
              </GlassCard>
            </div>

            {/* Golden Habit Rule + Shyam Partner Note */}
            <GlassCard glow="sage" className="p-4 flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-bold text-stone-900 dark:text-white">
                  A missed day is fine. Two in a row is a habit breaking. If you miss a day, just tick the next one.
                </p>
                <p className="text-[11px] text-sage-600 dark:text-sage-400 font-semibold">
                  Shyam checks this sheet with Tanu every Sunday 🤝
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="eightweek"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Weight Trend SVG Sparkline */}
            <GlassCard glow="amber" className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-terracotta-500" />
                    8-Week Progress Curve
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Watch the numbers fall, slowly and for good (29 Nov → 24 Jan)
                  </p>
                </div>
              </div>
              {weightPoints.length >= 2 ? (
                <div className="mt-3 h-32 w-full">
                  <svg viewBox="0 0 320 110" className="w-full h-full overflow-visible">
                    {(() => {
                      const minW = Math.min(...weightPoints.map((p) => p.val)) - 1;
                      const maxW = Math.max(...weightPoints.map((p) => p.val)) + 1;
                      const range = Math.max(0.5, maxW - minW);
                      const pts = weightPoints.map((p, idx) => {
                        const x = 20 + (idx / Math.max(1, weightPoints.length - 1)) * 280;
                        const y = 90 - ((p.val - minW) / range) * 70;
                        return { ...p, x, y };
                      });
                      const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                      return (
                        <>
                          <path
                            d={pathD}
                            fill="none"
                            stroke="url(#wtGrad)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                          {pts.map((p) => (
                            <g key={p.week}>
                              <circle cx={p.x} cy={p.y} r="5" fill="#DF7433" stroke="#FFF" strokeWidth="2" />
                              <text
                                x={p.x}
                                y={p.y - 10}
                                textAnchor="middle"
                                className="fill-stone-700 dark:fill-stone-200 text-[9px] font-bold"
                              >
                                {p.val}kg
                              </text>
                              <text
                                x={p.x}
                                y={106}
                                textAnchor="middle"
                                className="fill-stone-400 text-[8px]"
                              >
                                {p.label}
                              </text>
                            </g>
                          ))}
                          <defs>
                            <linearGradient id="wtGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#DF7433" />
                              <stop offset="100%" stopColor="#3D7A56" />
                            </linearGradient>
                          </defs>
                        </>
                      );
                    })()}
                  </svg>
                </div>
              ) : (
                <div className="mt-2 p-3 rounded-2xl glass-pill text-xs text-stone-500 dark:text-stone-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-terracotta-400 shrink-0" />
                  Enter Start (29 Nov) and Week 1 weight below to light up your live trend curve!
                </div>
              )}
            </GlassCard>

            {/* Full 8-Week Table */}
            <GlassCard className="p-3 overflow-x-auto">
              <table className="w-full min-w-[460px] text-xs">
                <thead>
                  <tr className="text-[11px] font-extrabold uppercase text-stone-500 dark:text-stone-400 border-b border-stone-200/70 dark:border-white/10">
                    <th className="py-2 text-left pl-2">Week</th>
                    <th className="py-2 text-left">Sunday</th>
                    <th className="py-2 text-center">Weight (kg)</th>
                    <th className="py-2 text-center">Waist (cm)</th>
                    <th className="py-2 text-center">Energy</th>
                    <th className="py-2 text-center">Ticks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/50 dark:divide-white/5">
                  {EIGHT_WEEKS.map((row) => {
                    const wr = weekRecords[row.week] || emptyWeek();
                    const ticks = row.week === 0 ? '—' : `${countWeekTicks(wr)} / 77`;
                    return (
                      <React.Fragment key={row.week}>
                        <tr>
                          <td className="py-2 pl-2 font-display font-bold text-stone-900 dark:text-white">
                            {row.label}
                          </td>
                          <td className="py-2 text-stone-500 dark:text-stone-400">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3 h-3" /> {row.displayDate}
                            </span>
                          </td>
                          <td className="py-1.5 text-center">
                            <input
                              type="number"
                              step="0.1"
                              value={wr.weight}
                              onChange={(e) =>
                                updateWeek(row.week, (p) => ({ ...p, weight: e.target.value }))
                              }
                              placeholder="—"
                              className="w-16 text-center py-1 rounded-lg glass-pill font-bold text-stone-900 dark:text-white"
                            />
                          </td>
                          <td className="py-1.5 text-center">
                            <input
                              type="number"
                              step="0.5"
                              value={wr.waist}
                              onChange={(e) =>
                                updateWeek(row.week, (p) => ({ ...p, waist: e.target.value }))
                              }
                              placeholder="—"
                              className="w-16 text-center py-1 rounded-lg glass-pill font-bold text-stone-900 dark:text-white"
                            />
                          </td>
                          <td className="py-1.5 text-center font-bold text-terracotta-600 dark:text-terracotta-400">
                            {wr.weight || wr.waist ? `${wr.energy}/10` : '—'}
                          </td>
                          <td className="py-1.5 text-center font-bold text-sage-600 dark:text-sage-400">
                            {ticks}
                          </td>
                        </tr>
                        {row.milestone && (
                          <tr className="bg-gradient-to-r from-amber-500/15 to-sage-500/15 font-bold">
                            <td colSpan={2} className="py-2 pl-2 text-terracotta-700 dark:text-terracotta-300">
                              {row.milestone.emoji} {row.milestone.title}
                            </td>
                            <td className="py-2 text-center text-stone-900 dark:text-white">
                              {row.milestone.weightTarget}
                            </td>
                            <td className="py-2 text-center text-stone-900 dark:text-white">
                              {row.milestone.waistTarget}
                            </td>
                            <td className="py-2 text-center text-stone-900 dark:text-white">
                              {row.milestone.energyTarget}
                            </td>
                            <td className="py-2 text-center text-sage-700 dark:text-sage-300">
                              {row.milestone.ticksTarget}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </GlassCard>

            {/* The Honest Truth About Results */}
            <div className="space-y-2">
              <h3 className="font-display text-sm font-extrabold text-stone-800 dark:text-stone-200 px-1">
                The honest truth about results
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HONEST_TRUTHS.map((item) => (
                  <GlassCard key={item.title} className="p-3.5">
                    <div className="text-xs font-extrabold text-stone-900 dark:text-white">
                      {item.title}
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                      {item.body}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* Private On-Device Photo Rule Card */}
            <GlassCard glow="amber" className="p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <Camera className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                    Photo Rule (Stored Privately on Device)
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300">
                    Take a front & side photo on 29 Nov in the same clothes, and again on 24 Jan. Photos show change the scale misses.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(
                  [
                    ['startFront', '29 Nov · Front'],
                    ['startSide', '29 Nov · Side'],
                    ['endFront', '24 Jan · Front'],
                    ['endSide', '24 Jan · Side'],
                  ] as [keyof PhotoProgress, string][]
                ).map(([slot, label]) => (
                  <label
                    key={slot}
                    className="relative aspect-[3/4] rounded-2xl glass-pill border border-dashed border-terracotta-400/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:shadow-glow-amber transition"
                  >
                    {photos[slot] ? (
                      <img
                        src={photos[slot]}
                        alt={label}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-2">
                        <Camera className="w-5 h-5 mx-auto text-terracotta-500 mb-1" />
                        <span className="text-[11px] font-bold text-stone-700 dark:text-stone-200">
                          {label}
                        </span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(slot, e.target.files?.[0])}
                    />
                  </label>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
