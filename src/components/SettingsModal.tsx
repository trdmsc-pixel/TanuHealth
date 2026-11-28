import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BellRing, Sun, Moon, Cloud, Download, Upload, CheckCircle2 } from 'lucide-react';
import { isSupabaseConfigured, syncSnapshotToCloud } from '../lib/supabase';
import {
  requestNotificationAccess,
  scheduleAllRoutineReminders,
  sendTestNotification,
} from '../lib/notifications';
import { exportAllTanuData, importAllTanuData } from '../lib/storage';
import type { RoutineItem } from '../data/planData';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  routine: RoutineItem[];
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  darkMode,
  setDarkMode,
  routine,
}) => {
  const [statusMsg, setStatusMsg] = useState<string>('');

  const handleEnableNotifications = async () => {
    const perm = await requestNotificationAccess();
    if (perm === 'granted') {
      const res = await scheduleAllRoutineReminders(routine);
      await sendTestNotification();
      setStatusMsg(
        `Scheduled ${res.scheduled} daily reminders (${res.mode === 'native' ? 'Android Native' : 'Web PWA'})!`
      );
    } else if (perm === 'unsupported') {
      setStatusMsg('Notifications work when installed as Android APK or PWA on Chrome.');
    } else {
      setStatusMsg('Notification permission denied — enable it in phone settings.');
    }
  };

  const handleExport = () => {
    const json = exportAllTanuData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tanuhealth-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON downloaded!');
  };

  const handleImport = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && importAllTanuData(reader.result)) {
        setStatusMsg('Backup restored! Reloading...');
        setTimeout(() => window.location.reload(), 600);
      } else {
        setStatusMsg('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleCloudSync = async () => {
    const res = await syncSnapshotToCloud({ exportedAt: new Date().toISOString() });
    setStatusMsg(res.message);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-end sm:items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-md rounded-[28px] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                TanuHealth Settings
              </h3>
              <button onClick={onClose} className="p-1.5 rounded-full glass-pill text-stone-500">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Theme Switcher */}
            <div className="glass-pill rounded-2xl p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {darkMode ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-terracotta-500" />}
                <div>
                  <div className="text-xs font-extrabold text-stone-900 dark:text-white">
                    {darkMode ? 'Midnight Aurora Glass' : 'Luminous Cream Glass'}
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400">
                    Switch glow &amp; glass appearance
                  </div>
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-terracotta-500 to-sage-500 text-white text-xs font-bold"
              >
                Toggle
              </button>
            </div>

            {/* Notifications */}
            <div className="glass-pill rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-stone-900 dark:text-white">
                <BellRing className="w-4 h-4 text-terracotta-500" />
                Daily Routine Notifications
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                Schedules alerts for every enabled step in your editable Daily Routine (Android APK native alerts + Web PWA).
              </p>
              <button
                onClick={handleEnableNotifications}
                className="w-full py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-bold shadow-glow-amber"
              >
                Enable &amp; Sync All Reminders
              </button>
            </div>

            {/* Supabase Cloud Sync */}
            <div className="glass-pill rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-extrabold text-stone-900 dark:text-white">
                  <Cloud className="w-4 h-4 text-sage-500" />
                  Supabase Cloud Sync
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sage-500/15 text-sage-600 dark:text-sage-300">
                  {isSupabaseConfigured ? 'Connected' : 'Local-First Mode'}
                </span>
              </div>
              <button
                onClick={handleCloudSync}
                className="w-full py-2 rounded-xl glass-pill text-xs font-bold text-stone-700 dark:text-stone-200"
              >
                Check / Sync Now
              </button>
            </div>

            {/* Backup Export / Import */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleExport}
                className="py-2.5 rounded-xl glass-pill text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export Backup
              </button>
              <label className="py-2.5 rounded-xl glass-pill text-xs font-bold text-stone-700 dark:text-stone-200 flex items-center justify-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Import Backup
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => handleImport(e.target.files?.[0])}
                />
              </label>
            </div>

            {statusMsg && (
              <div className="rounded-xl bg-sage-500/15 text-sage-700 dark:text-sage-300 px-3 py-2 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {statusMsg}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
