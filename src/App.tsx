import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckSquare,
  CalendarDays,
  UtensilsCrossed,
  Dumbbell,
  Stethoscope,
  SlidersHorizontal,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';
import {
  PLAN_META,
  DEFAULT_ROUTINE,
  DEFAULT_MEDICINES,
  DEFAULT_RETESTS,
  type RoutineItem,
} from './data/planData';
import { usePersistedState, getTodayKey } from './lib/storage';
import { scheduleAllRoutineReminders } from './lib/notifications';
import { RoutineTab } from './components/RoutineTab';
import { ProgressTab, countWeekTicks, type WeekRecord, type PhotoProgress } from './components/ProgressTab';
import { FoodTab } from './components/FoodTab';
import { MoveTab } from './components/MoveTab';
import { DoctorTab, type MedicalState } from './components/DoctorTab';
import { SettingsModal } from './components/SettingsModal';

type MainTab = 'routine' | 'progress' | 'food' | 'move' | 'doctor';

const NAV_TABS: { id: MainTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'routine', label: 'Routine', icon: CheckSquare },
  { id: 'progress', label: '8 Weeks', icon: CalendarDays },
  { id: 'food', label: 'Food', icon: UtensilsCrossed },
  { id: 'move', label: 'Move', icon: Dumbbell },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('routine');
  const [darkMode, setDarkMode] = usePersistedState<boolean>('tanuhealth_dark', false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState<string>('');

  const [routine, setRoutine] = usePersistedState<RoutineItem[]>('tanuhealth_routine_v1', DEFAULT_ROUTINE);
  const todayKey = getTodayKey();
  const [dailyLogs, setDailyLogs] = usePersistedState<
    Record<
      string,
      {
        completedIds: string[];
        waterBottles: number;
        dairyServings: number;
        steps: number;
        noFriedMaida: boolean;
        thyroidTakenAt: number | null;
      }
    >
  >('tanuhealth_daily_logs_v1', {});

  const [activeWeek, setActiveWeek] = usePersistedState<number>('tanuhealth_active_week', 1);
  const [weekRecords, setWeekRecords] = usePersistedState<Record<number, WeekRecord>>('tanuhealth_weeks_v1', {});
  const [photos, setPhotos] = usePersistedState<PhotoProgress>('tanuhealth_photos_v1', {});
  const [smogMode, setSmogMode] = usePersistedState<boolean>('tanuhealth_smog_mode', false);
  const [medical, setMedical] = usePersistedState<MedicalState>('tanuhealth_medical_v1', {
    stepsDone: {},
    questionsDone: {},
    questionNotes: {},
    medicines: DEFAULT_MEDICINES,
    retests: DEFAULT_RETESTS,
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const todayLog = dailyLogs[todayKey] || {
    completedIds: [],
    waterBottles: 0,
    dairyServings: 0,
    steps: 0,
    noFriedMaida: true,
    thyroidTakenAt: null,
  };

  const setTodayLog = (
    updater: (prev: typeof todayLog) => typeof todayLog
  ) => {
    setDailyLogs((prev) => ({
      ...prev,
      [todayKey]: updater(prev[todayKey] || todayLog),
    }));
  };

  const winningWeeksCount = [1, 2, 3, 4, 5, 6, 7, 8].filter(
    (w) => countWeekTicks(weekRecords[w]) >= 60
  ).length;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleSyncReminders = async (items: RoutineItem[]) => {
    const res = await scheduleAllRoutineReminders(items);
    showToast(`Reminders updated (${res.scheduled} active)`);
  };

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-500 ${
        darkMode ? 'aurora-canvas-dark text-white' : 'aurora-canvas-light text-stone-900'
      }`}
    >
      {/* Floating Ambient Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="animate-float-slow absolute -top-24 -left-24 w-72 h-72 rounded-full bg-terracotta-400/25 dark:bg-terracotta-500/20 blur-3xl" />
        <div
          className="animate-float-slow absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-sage-400/25 dark:bg-sage-500/20 blur-3xl"
          style={{ animationDelay: '2.5s' }}
        />
      </div>

      {/* Main Centered App Container */}
      <div className="relative z-10 max-w-2xl mx-auto px-3.5 sm:px-5 pt-4 pb-28">
        {/* Glassmorphic Top Header */}
        <header className="glass-panel rounded-[26px] px-4 py-3.5 mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F6A366] via-[#DF7433] to-[#3D7A56] flex items-center justify-center text-white shadow-glow-amber shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-lg font-extrabold tracking-tight truncate">
                  TanuHealth
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-terracotta-500 text-white text-[10px] font-extrabold shrink-0">
                  −5 kg by 24 Jan
                </span>
              </div>
              <p className="text-[11px] font-semibold text-sage-700 dark:text-sage-300 truncate">
                {PLAN_META.subBadge} · Week {activeWeek} of 8
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-2xl glass-pill text-stone-700 dark:text-amber-300"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setSettingsOpen(true)}
              className="p-2.5 rounded-2xl glass-pill text-stone-700 dark:text-stone-200"
              aria-label="Open settings"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </motion.button>
          </div>
        </header>

        {/* Animated Sliding & Fading Tab Content */}
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'routine' && (
                <RoutineTab
                  routine={routine}
                  setRoutine={setRoutine}
                  todayLog={todayLog}
                  setTodayLog={setTodayLog}
                  onSyncReminders={handleSyncReminders}
                />
              )}
              {activeTab === 'progress' && (
                <ProgressTab
                  activeWeek={activeWeek}
                  setActiveWeek={setActiveWeek}
                  weekRecords={weekRecords}
                  setWeekRecords={setWeekRecords}
                  photos={photos}
                  setPhotos={setPhotos}
                />
              )}
              {activeTab === 'food' && <FoodTab />}
              {activeTab === 'move' && (
                <MoveTab
                  activeWeek={activeWeek}
                  smogMode={smogMode}
                  setSmogMode={setSmogMode}
                  winningWeeksCount={winningWeeksCount}
                />
              )}
              {activeTab === 'doctor' && (
                <DoctorTab medical={medical} setMedical={setMedical} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-stone-900/90 dark:bg-white/95 text-white dark:text-stone-900 text-xs font-bold shadow-xl backdrop-blur-md"
          >
            ✨ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luminous Floating Glass Bottom Navigation Dock */}
      <nav className="fixed bottom-3.5 inset-x-0 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto glass-panel rounded-[28px] p-1.5 flex items-center gap-1 shadow-2xl max-w-md w-full">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                whileTap={{ scaleX: 1.12, scaleY: 0.88 }}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 py-2 rounded-[22px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? 'text-white' : 'text-stone-600 dark:text-stone-300'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="bottomNavJellyPill"
                    transition={{ type: 'spring', stiffness: 460, damping: 26 }}
                    className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-terracotta-500 via-[#E27939] to-sage-500 shadow-glow-amber"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10 font-display text-[10px] font-bold">
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Settings & Sync Modal */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        routine={routine}
      />
    </div>
  );
}
