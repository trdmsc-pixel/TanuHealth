import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playJellyChime, triggerJellyHaptic } from '../lib/notifications';

interface JellyCheckboxProps {
  checked: boolean;
  onChange: () => void;
  size?: 'sm' | 'md' | 'lg';
  accent?: 'amber' | 'sage' | 'rose';
  ariaLabel?: string;
}

const SPARKLES = [0, 45, 90, 135, 180, 225, 270, 315];

export const JellyCheckbox: React.FC<JellyCheckboxProps> = ({
  checked,
  onChange,
  size = 'md',
  accent = 'sage',
  ariaLabel = 'Toggle habit',
}) => {
  const [burstKey, setBurstKey] = useState(0);

  const dims =
    size === 'sm'
      ? 'w-7 h-7 rounded-[10px]'
      : size === 'lg'
      ? 'w-11 h-11 rounded-[15px]'
      : 'w-9 h-9 rounded-[13px]';

  const gradient =
    accent === 'amber'
      ? 'from-[#F6A366] via-[#DF7433] to-[#C85A1E]'
      : accent === 'rose'
      ? 'from-[#F472B6] via-[#E11D48] to-[#BE123C]'
      : 'from-[#5CB37D] via-[#3D7A56] to-[#2B6141]';

  const glowShadow =
    accent === 'amber'
      ? '0 0 22px rgba(223, 116, 51, 0.58)'
      : accent === 'rose'
      ? '0 0 22px rgba(225, 29, 72, 0.5)'
      : '0 0 22px rgba(61, 122, 86, 0.58)';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !checked;
    if (nextState) {
      setBurstKey((k) => k + 1);
    }
    playJellyChime(nextState);
    void triggerJellyHaptic();
    onChange();
  };

  return (
    <div className="relative inline-flex items-center justify-center shrink-0">
      {/* Radial Sparkle Burst on Check */}
      <AnimatePresence>
        {checked && burstKey > 0 && (
          <div key={burstKey} className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {SPARKLES.map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const dist = size === 'sm' ? 18 : 26;
              return (
                <motion.span
                  key={angle}
                  initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                  animate={{
                    x: Math.cos(rad) * dist,
                    y: Math.sin(rad) * dist,
                    scale: [0.3, 1.15, 0],
                    opacity: [1, 0.95, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut', delay: i * 0.012 }}
                  className={`absolute w-1.5 h-1.5 rounded-full ${
                    i % 2 === 0 ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                />
              );
            })}
            <motion.span
              initial={{ scale: 0.6, opacity: 0.7 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={`absolute inset-0 rounded-full border-2 ${
                accent === 'amber' ? 'border-amber-400/70' : 'border-emerald-400/70'
              }`}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Jelly Squircle Button */}
      <motion.button
        type="button"
        aria-label={ariaLabel}
        aria-pressed={checked}
        onClick={handleClick}
        whileTap={{ scaleX: 1.24, scaleY: 0.78 }}
        animate={
          checked
            ? {
                scaleX: [1, 1.25, 0.86, 1.08, 1],
                scaleY: [1, 0.8, 1.18, 0.94, 1],
              }
            : { scaleX: 1, scaleY: 1 }
        }
        transition={{
          type: 'spring',
          stiffness: 520,
          damping: 18,
        }}
        style={{ boxShadow: checked ? glowShadow : undefined }}
        className={`relative ${dims} flex items-center justify-center transition-colors duration-200 cursor-pointer select-none overflow-hidden ${
          checked
            ? `bg-gradient-to-br ${gradient} border border-white/40`
            : 'bg-white/65 dark:bg-white/10 border-2 border-stone-300/90 dark:border-white/20 hover:border-terracotta-400/70'
        }`}
      >
        {/* Top Glossy Glass Specular Highlight */}
        <span className="pointer-events-none absolute inset-x-1 top-0.5 h-[42%] rounded-full bg-gradient-to-b from-white/55 to-transparent" />

        <svg
          viewBox="0 0 24 24"
          className={size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'}
          fill="none"
        >
          <motion.path
            d="M5.5 12.6L10.1 17.2L18.8 7.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={26}
            initial={false}
            animate={{
              strokeDashoffset: checked ? 0 : 26,
              opacity: checked ? 1 : 0,
            }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          />
        </svg>
      </motion.button>
    </div>
  );
};
