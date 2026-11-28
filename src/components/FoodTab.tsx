import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, ArrowRight, Sparkles, RefreshCw, ChefHat, Leaf } from 'lucide-react';
import {
  TANU_PORTIONS,
  GOLDEN_RULES,
  EVERY_SINGLE_DAY,
  WEEKLY_MENU,
  SMART_SWAPS,
  STAR_RECIPES,
  type DayMenu,
} from '../data/planData';
import { GlassCard } from './GlassCard';

type FoodSubTab = 'plate' | 'menu' | 'swaps' | 'recipes';

export const FoodTab: React.FC = () => {
  const [subTab, setSubTab] = useState<FoodSubTab>('menu');
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0..Sun=6
  const [menuOrder, setMenuOrder] = useState<DayMenu[]>(WEEKLY_MENU);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(todayIdx);
  const [swapSource, setSwapSource] = useState<number | null>(null);
  const [openRecipe, setOpenRecipe] = useState<string>(STAR_RECIPES[0].id);

  const activeDay = menuOrder[selectedDayIdx];

  const handleSwapDay = (targetIdx: number) => {
    if (swapSource === null) {
      setSwapSource(targetIdx);
      return;
    }
    if (swapSource === targetIdx) {
      setSwapSource(null);
      return;
    }
    const copy = [...menuOrder];
    const a = copy[swapSource];
    const b = copy[targetIdx];
    copy[swapSource] = {
      ...a,
      breakfast: b.breakfast,
      lunch: b.lunch,
      snack: b.snack,
      dinner: b.dinner,
    };
    copy[targetIdx] = {
      ...b,
      breakfast: a.breakfast,
      lunch: a.lunch,
      snack: a.snack,
      dinner: a.dinner,
    };
    setMenuOrder(copy);
    setSelectedDayIdx(targetIdx);
    setSwapSource(null);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Sub-tab Pill Bar */}
      <div className="glass-panel p-1.5 rounded-2xl grid grid-cols-4 gap-1">
        {(
          [
            ['menu', 'Menu'],
            ['plate', 'Tanu Plate'],
            ['swaps', 'Swaps'],
            ['recipes', '6 Recipes'],
          ] as [FoodSubTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSubTab(id)}
            className={`relative py-2 rounded-xl font-display text-[11px] sm:text-xs font-bold transition ${
              subTab === id ? 'text-white' : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            {subTab === id && (
              <motion.span
                layoutId="foodSubTabPill"
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-terracotta-500 to-sage-500 shadow-glow-amber"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {subTab === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Day Picker + Swap Mode */}
            <GlassCard glow="amber" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                    Satvic Weekly Menu
                  </h2>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400">
                    No onion, no garlic · Hing + ginger + jeera bring the taste
                  </p>
                </div>
                <button
                  onClick={() => setSwapSource(swapSource === null ? selectedDayIdx : null)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold transition ${
                    swapSource !== null
                      ? 'bg-terracotta-500 text-white shadow-glow-amber'
                      : 'glass-pill text-stone-600 dark:text-stone-300'
                  }`}
                >
                  <RefreshCw className="w-3 h-3" />
                  {swapSource !== null ? 'Pick day to swap' : 'Swap Days'}
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {menuOrder.map((d, idx) => (
                  <motion.button
                    key={d.day}
                    whileTap={{ scale: 0.92 }}
                    onClick={() =>
                      swapSource !== null ? handleSwapDay(idx) : setSelectedDayIdx(idx)
                    }
                    className={`py-2 rounded-xl font-display text-xs font-extrabold transition ${
                      swapSource === idx
                        ? 'bg-amber-400 text-stone-900 ring-2 ring-white'
                        : selectedDayIdx === idx
                        ? 'bg-gradient-to-br from-terracotta-500 to-amber-500 text-white shadow-glow-amber'
                        : 'glass-pill text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    {d.day}
                  </motion.button>
                ))}
              </div>
            </GlassCard>

            {/* Active Day 4 Meals */}
            <motion.div
              key={activeDay.day + activeDay.breakfast.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {[
                { slot: '9:00 AM BREAKFAST', emoji: '🍳', data: activeDay.breakfast, glow: 'amber' as const },
                { slot: '2:00 PM LUNCH', emoji: '🥗', data: activeDay.lunch, glow: 'sage' as const },
                { slot: '4:30 PM SNACK', emoji: '🍵', data: activeDay.snack, glow: 'none' as const },
                { slot: 'DINNER BY 9:00 PM', emoji: '🌙', data: activeDay.dinner, glow: 'none' as const },
              ].map((m) => (
                <GlassCard key={m.slot} glow={m.glow} className="p-4">
                  <div className="text-[10px] font-extrabold tracking-wider uppercase text-sage-600 dark:text-sage-400">
                    {m.emoji} {m.slot}
                  </div>
                  <div className="font-display text-base font-extrabold text-stone-900 dark:text-white mt-1">
                    {m.data.title}
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">{m.data.note}</p>
                </GlassCard>
              ))}
            </motion.div>

            {/* Fixed Every Day Strip */}
            <GlassCard className="p-4 space-y-2.5">
              <div className="font-display text-xs font-extrabold uppercase tracking-wider text-terracotta-600 dark:text-terracotta-400">
                🗓️ Fixed Every Single Day
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="glass-pill rounded-2xl p-3">
                  <div className="text-xs font-extrabold text-stone-900 dark:text-white">11:00 AM 🍎</div>
                  <p className="text-[11px] text-stone-600 dark:text-stone-300 mt-0.5">
                    1 fruit: guava, apple, orange, papaya or pomegranate
                  </p>
                </div>
                <div className="glass-pill rounded-2xl p-3">
                  <div className="text-xs font-extrabold text-stone-900 dark:text-white">12:00 PM 🥛</div>
                  <p className="text-[11px] text-stone-600 dark:text-stone-300 mt-0.5">
                    Masala chaas: jeera, pudina, kala namak
                  </p>
                </div>
                <div className="glass-pill rounded-2xl p-3">
                  <div className="text-xs font-extrabold text-stone-900 dark:text-white">10:15 PM 🌙</div>
                  <p className="text-[11px] text-stone-600 dark:text-stone-300 mt-0.5">
                    Warm haldi milk, no sugar, if hungry
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-3 text-xs text-stone-700 dark:text-stone-200">
                <strong>Salad = anything crunchy:</strong> cucumber, carrot, tomato, mooli, beetroot with lemon + kala namak + roasted jeera.
                <div className="mt-1 text-[11px] text-sage-700 dark:text-sage-300 font-semibold">
                  Winter bonus: sarson, methi, bathua, matar, gajar are all in season! · Cooking for Shyam & Nitya? Same dish for everyone — Tanu just follows her portions + salad + curd.
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {subTab === 'plate' && (
          <motion.div
            key="plate"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            {/* Interactive Visual Tanu Plate */}
            <GlassCard glow="sage" className="p-5">
              <div className="text-center mb-3">
                <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white">
                  The Tanu Plate
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Your usual home food, rebalanced. Nothing boring, nothing banned.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <svg viewBox="0 0 240 240" className="w-56 h-56 drop-shadow-xl shrink-0">
                  <circle cx="120" cy="120" r="112" fill="rgba(255,255,255,0.75)" stroke="#292524" strokeWidth="4" />
                  {/* Left Half: Sabzi + Salad */}
                  <path d="M120,16 A104,104 0 0,0 120,224 Z" fill="#C7E4D0" />
                  {/* Top Right Quarter: Protein */}
                  <path d="M120,16 A104,104 0 0,1 224,120 L120,120 Z" fill="#F7D3B6" />
                  {/* Bottom Right Quarter: Grain */}
                  <path d="M224,120 A104,104 0 0,1 120,224 L120,120 Z" fill="#F2E4CE" />
                  <line x1="120" y1="16" x2="120" y2="224" stroke="#292524" strokeWidth="3" />
                  <line x1="120" y1="120" x2="224" y2="120" stroke="#292524" strokeWidth="3" />
                  <text x="68" y="106" textAnchor="middle" className="fill-stone-900 font-display text-[13px] font-extrabold">½ SABZI</text>
                  <text x="68" y="123" textAnchor="middle" className="fill-stone-900 font-display text-[13px] font-extrabold">+ SALAD</text>
                  <text x="68" y="140" textAnchor="middle" className="fill-sage-700 text-[10px] font-bold">fill this first</text>
                  <text x="166" y="74" textAnchor="middle" className="fill-stone-900 font-display text-[12px] font-extrabold">¼ PROTEIN</text>
                  <text x="166" y="90" textAnchor="middle" className="fill-stone-700 text-[9px] font-semibold">dal · paneer</text>
                  <text x="166" y="103" textAnchor="middle" className="fill-stone-700 text-[9px] font-semibold">rajma · chana</text>
                  <text x="166" y="156" textAnchor="middle" className="fill-stone-900 font-display text-[12px] font-extrabold">¼ GRAIN</text>
                  <text x="166" y="172" textAnchor="middle" className="fill-stone-700 text-[9px] font-semibold">2 roti OR</text>
                  <text x="166" y="185" textAnchor="middle" className="fill-stone-700 text-[9px] font-semibold">1 katori rice</text>
                </svg>

                <div className="space-y-3 flex-1">
                  <div className="glass-pill rounded-2xl p-3">
                    <div className="text-xs font-extrabold text-stone-900 dark:text-white">
                      🥣 + 1 katori curd on the side
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                      Every lunch and dinner. This is your B12, calcium and protein.
                    </p>
                  </div>
                  <div className="glass-pill rounded-2xl p-3">
                    <div className="text-xs font-extrabold text-terracotta-600 dark:text-terracotta-400 mb-1">
                      ✋ 4 Golden Rules
                    </div>
                    <ul className="space-y-1 text-xs text-stone-700 dark:text-stone-200">
                      {GOLDEN_RULES.map((rule) => (
                        <li key={rule} className="flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-terracotta-400 shrink-0" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Portions & Every Single Day */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <GlassCard className="p-4">
                <h3 className="font-display text-sm font-extrabold text-stone-900 dark:text-white mb-2.5">
                  📏 Tanu&apos;s Portions
                </h3>
                <div className="divide-y divide-stone-200/60 dark:divide-white/10">
                  {TANU_PORTIONS.map((p) => (
                    <div key={p.item} className="py-2 flex items-center justify-between gap-2 text-xs">
                      <span className="text-stone-700 dark:text-stone-200 font-medium">{p.item}</span>
                      <span className="font-display font-extrabold text-terracotta-600 dark:text-terracotta-400 shrink-0">
                        {p.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-4">
                <h3 className="font-display text-sm font-extrabold text-stone-900 dark:text-white mb-2.5">
                  ✅ Every Single Day
                </h3>
                <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-200">
                  {EVERY_SINGLE_DAY.map((line) => (
                    <li key={line} className="glass-pill rounded-xl px-3 py-2 font-medium">
                      {line}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </motion.div>
        )}

        {subTab === 'swaps' && (
          <motion.div
            key="swaps"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24 }}
            className="space-y-4"
          >
            <GlassCard glow="amber" className="p-4 space-y-2.5">
              <div>
                <h2 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
                  Smart Swaps — Same Taste, Better Body
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Don&apos;t give it up. Swap it.
                </p>
              </div>
              <div className="space-y-2">
                {SMART_SWAPS.map((s) => (
                  <div
                    key={s.from}
                    className="glass-pill rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 text-xs"
                  >
                    <span className="line-through text-stone-400 dark:text-stone-500 sm:w-[44%]">
                      {s.from}
                    </span>
                    <ArrowRight className="w-4 h-4 text-terracotta-500 shrink-0 hidden sm:block" />
                    <span className="font-bold text-sage-700 dark:text-sage-300 flex-1">
                      → {s.to}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <GlassCard className="p-4 space-y-1.5 text-xs">
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-terracotta-500" /> Eating out (max 1/week)
                </div>
                <p className="text-stone-700 dark:text-stone-200">
                  <strong>Pick:</strong> paneer tikka, tandoori roti, dal tadka, idli/dosa + sambar, salad
                </p>
                <p className="text-stone-700 dark:text-stone-200">
                  <strong>Skip:</strong> naan, butter/cream gravy, fried starters, cola
                </p>
                <p className="text-stone-600 dark:text-stone-300">
                  Share 1 main dish · Salad first · Dessert? Share 1 between 2.
                </p>
              </GlassCard>

              <GlassCard className="p-4 space-y-1.5 text-xs">
                <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                  🥤 Craving a fizzy drink?
                </div>
                <ul className="space-y-1 text-stone-700 dark:text-stone-200">
                  <li>• <strong>Nimbu-pudina fizz:</strong> soda + lemon + kala namak + mint + ice</li>
                  <li>• <strong>Kombucha:</strong> 2 a week is fine</li>
                  <li>• <strong>Coconut water</strong> on hot days</li>
                  <li>• Zero-sugar still keeps the sweet craving alive. Go less, slowly.</li>
                </ul>
              </GlassCard>
            </div>

            <GlassCard glow="sage" className="p-4 text-xs space-y-1">
              <div className="font-bold text-stone-900 dark:text-white">
                Ate too much yesterday? Don&apos;t skip meals today. Just go back to the plan.
              </div>
              <p className="text-stone-500 dark:text-stone-400">
                No diet powders, fat burners or &quot;detox&quot; teas. Some of them can harm the liver.
              </p>
            </GlassCard>
          </motion.div>
        )}

        {subTab === 'recipes' && (
          <motion.div
            key="recipes"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24 }}
            className="space-y-3"
          >
            <div className="px-1">
              <h2 className="font-display text-lg font-extrabold text-stone-900 dark:text-white flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-terracotta-500" /> 6 Star Satvic Recipes
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Tasty, quick, Satvic. Tip: make makhana, seed mix & hung curd on Sunday!
              </p>
            </div>

            {STAR_RECIPES.map((rec) => {
              const isOpen = openRecipe === rec.id;
              return (
                <GlassCard key={rec.id} glow={isOpen ? 'amber' : 'none'} className="overflow-hidden">
                  <button
                    onClick={() => setOpenRecipe(isOpen ? '' : rec.id)}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-terracotta-400 to-amber-500 text-white font-display font-extrabold text-sm flex items-center justify-center shadow-glow-amber">
                        {rec.number}
                      </span>
                      <div>
                        <div className="font-display text-sm font-extrabold text-stone-900 dark:text-white">
                          {rec.title}
                        </div>
                        <div className="text-[11px] font-semibold text-sage-600 dark:text-sage-400">
                          {rec.tag}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-terracotta-500">
                      {isOpen ? 'Hide' : 'Recipe'}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4"
                      >
                        <p className="text-xs text-stone-700 dark:text-stone-200 leading-relaxed glass-pill rounded-2xl p-3.5">
                          {rec.instructions}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              );
            })}

            <GlassCard glow="sage" className="p-4 flex items-start gap-3">
              <Leaf className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" />
              <div className="text-xs">
                <div className="font-display font-extrabold text-stone-900 dark:text-white">
                  🌻 Weekly Seed Mix (Make Once a Week)
                </div>
                <p className="text-stone-600 dark:text-stone-300 mt-0.5 leading-relaxed">
                  Dry-roast 2 tbsp each of alsi (flax), sunflower seeds and til. Cool and store in a jar. Sprinkle 1 tbsp a day on curd, salad or poha.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
