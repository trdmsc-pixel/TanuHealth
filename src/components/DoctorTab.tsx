import React from 'react';
import { Stethoscope, Pill, CalendarClock, ShieldAlert, Baby } from 'lucide-react';
import {
  PLAN_META,
  DOCTOR_STEPS,
  DOCTOR_QUESTIONS,
  type MedicineRow,
  type RetestRow,
} from '../data/planData';
import { JellyCheckbox } from './JellyCheckbox';
import { GlassCard } from './GlassCard';

export interface MedicalState {
  stepsDone: Record<string, boolean>;
  questionsDone: Record<number, boolean>;
  questionNotes: Record<number, string>;
  medicines: MedicineRow[];
  retests: RetestRow[];
}

interface DoctorTabProps {
  medical: MedicalState;
  setMedical: React.Dispatch<React.SetStateAction<MedicalState>>;
}

export const DoctorTab: React.FC<DoctorTabProps> = ({ medical, setMedical }) => {
  return (
    <div className="space-y-4 pb-6">
      {/* Lab Baseline Summary */}
      <GlassCard glow="amber" className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
              Do These First · Report of {PLAN_META.labSummary.reportDate}
            </div>
            <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-terracotta-500" />
              Doctor Checklist &amp; Medicines
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {PLAN_META.labSummary.markers.map((m) => (
            <div key={m.name} className="glass-pill rounded-2xl p-2.5 text-center">
              <div className="text-[10px] font-bold text-stone-500 dark:text-stone-400">
                {m.name}
              </div>
              <div className="font-display text-base font-extrabold text-terracotta-600 dark:text-terracotta-400">
                {m.value}
              </div>
              <div className="text-[10px] text-stone-500 dark:text-stone-400 leading-tight mt-0.5">
                {m.status}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 5 Priority Doctor Steps */}
      <div className="space-y-2.5">
        {DOCTOR_STEPS.map((step) => {
          const done = Boolean(medical.stepsDone[step.id]);
          return (
            <GlassCard key={step.id} glow={done ? 'sage' : 'none'} className="p-3.5 flex items-start gap-3.5">
              <div className="pt-0.5">
                <JellyCheckbox
                  checked={done}
                  onChange={() =>
                    setMedical((p) => ({
                      ...p,
                      stepsDone: { ...p.stepsDone, [step.id]: !done },
                    }))
                  }
                  accent="amber"
                  ariaLabel={step.title}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-display text-sm font-extrabold ${
                      done ? 'line-through text-stone-400' : 'text-stone-900 dark:text-white'
                    }`}
                  >
                    {step.number} · {step.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-terracotta-500/15 text-terracotta-600 dark:text-terracotta-300 text-[10px] font-extrabold uppercase">
                    {step.dueTag}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* 7 Questions to Ask */}
      <GlassCard className="p-4 space-y-3">
        <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
          ❓ Questions to Ask (Tick When Answered &amp; Jot Notes)
        </div>
        <div className="space-y-2.5">
          {DOCTOR_QUESTIONS.map((q, idx) => {
            const done = Boolean(medical.questionsDone[idx]);
            return (
              <div key={idx} className="glass-pill rounded-2xl p-3 space-y-2">
                <div className="flex items-start gap-3">
                  <JellyCheckbox
                    size="sm"
                    checked={done}
                    onChange={() =>
                      setMedical((p) => ({
                        ...p,
                        questionsDone: { ...p.questionsDone, [idx]: !done },
                      }))
                    }
                    ariaLabel={q}
                  />
                  <span
                    className={`text-xs font-bold leading-snug ${
                      done ? 'line-through text-stone-400' : 'text-stone-800 dark:text-stone-100'
                    }`}
                  >
                    {q}
                  </span>
                </div>
                <input
                  value={medical.questionNotes[idx] || ''}
                  onChange={(e) =>
                    setMedical((p) => ({
                      ...p,
                      questionNotes: { ...p.questionNotes, [idx]: e.target.value },
                    }))
                  }
                  placeholder="Write doctor's answer here..."
                  className="w-full rounded-xl px-3 py-1.5 bg-white/65 dark:bg-white/5 text-xs text-stone-800 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-terracotta-400"
                />
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Editable Medicines & Doses */}
      <GlassCard className="p-4 space-y-3">
        <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
          <Pill className="w-4 h-4 text-sage-500" />
          Medicines &amp; Doses (Fill After Doctor Visit)
        </div>
        <div className="space-y-2.5">
          {medical.medicines.map((med, idx) => (
            <div key={med.id} className="glass-pill rounded-2xl p-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xs font-extrabold text-stone-900 dark:text-white">
                  {med.name}
                </span>
                <span className="text-[11px] font-bold text-terracotta-600 dark:text-terracotta-400">
                  {med.when}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">{med.caution}</p>
              <input
                value={med.dose}
                onChange={(e) => {
                  const next = [...medical.medicines];
                  next[idx] = { ...med, dose: e.target.value };
                  setMedical((p) => ({ ...p, medicines: next }));
                }}
                placeholder="Type prescribed name & dose (e.g. Thyronorm 50 mcg)..."
                className="w-full rounded-xl px-3 py-1.5 bg-white/75 dark:bg-white/10 text-xs font-semibold text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sage-400"
              />
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Re-test Calendar */}
      <GlassCard className="p-4 space-y-3">
        <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-terracotta-500" />
          Re-test Calendar
        </div>
        <div className="space-y-2">
          {medical.retests.map((rt, idx) => (
            <div
              key={rt.id}
              className="glass-pill rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <div className="text-xs font-extrabold text-stone-900 dark:text-white">{rt.test}</div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400">{rt.when}</div>
              </div>
              <input
                type="date"
                value={rt.bookedDate}
                onChange={(e) => {
                  const next = [...medical.retests];
                  next[idx] = { ...rt, bookedDate: e.target.value };
                  setMedical((p) => ({ ...p, retests: next }));
                }}
                className="rounded-xl px-3 py-1.5 bg-white/80 dark:bg-white/10 text-xs font-bold text-stone-900 dark:text-white"
              />
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Green Light + Red Flag Cards */}
      <GlassCard glow="sage" className="p-4 flex items-start gap-3">
        <Baby className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" />
        <p className="text-xs text-stone-800 dark:text-stone-100 leading-relaxed">
          <strong>Green light for trying for a baby</strong> = TSH in the 0.5–2.5 range, B12 and Vitamin D corrected, and the gynaecologist says yes.
        </p>
      </GlassCard>

      <GlassCard glow="rose" className="p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
        <div className="text-xs text-stone-800 dark:text-stone-100 leading-relaxed">
          <strong>See a doctor the same day if:</strong> numbness or weakness in the legs · yellow eyes or dark urine · chest pain or fainting · a lump in the neck or trouble swallowing · feeling very low or hopeless.
          <div className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
            This plan supports the doctor&apos;s treatment. It doesn&apos;t replace it.
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
