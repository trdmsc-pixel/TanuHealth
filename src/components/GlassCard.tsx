import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'none' | 'amber' | 'sage' | 'rose';
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = 'none',
  delay = 0,
}) => {
  const glowRing =
    glow === 'amber'
      ? 'ring-1 ring-terracotta-400/55 shadow-glow-amber'
      : glow === 'sage'
      ? 'ring-1 ring-sage-400/55 shadow-glow-sage'
      : glow === 'rose'
      ? 'ring-1 ring-rose-400/50 shadow-[0_0_24px_-4px_rgba(244,63,94,0.4)]'
      : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.34, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-panel relative rounded-[24px] overflow-hidden ${glowRing} ${className}`}
    >
      {/* Specular top edge sheen */}
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/80 dark:via-white/25 to-transparent" />
      {children}
    </motion.div>
  );
};
