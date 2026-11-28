export interface RoutineItem {
  id: string;
  timeLabel: string;
  notifyTime: string; // HH:MM 24h
  emoji: string;
  title: string;
  subtitle: string;
  highlighted?: boolean;
  reminderEnabled: boolean;
  category: 'medicine' | 'meal' | 'hydration' | 'movement' | 'rest' | 'family';
  isThyroid?: boolean;
}

export interface WeeklyHabit {
  id: string;
  emoji: string;
  label: string;
  detail?: string;
}

export interface WeekScheduleRow {
  week: number; // 0 = Start, 1..8
  label: string;
  sundayDate: string; // YYYY-MM-DD
  displayDate: string;
  milestone?: {
    title: string;
    weightTarget: string;
    waistTarget: string;
    energyTarget: string;
    ticksTarget: string;
    emoji: string;
  };
}

export interface DayMenu {
  day: 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';
  fullDay: string;
  breakfast: { title: string; note: string };
  lunch: { title: string; note: string };
  snack: { title: string; note: string };
  dinner: { title: string; note: string };
}

export interface SmartSwap {
  from: string;
  to: string;
}

export interface Recipe {
  id: string;
  number: number;
  title: string;
  tag: string;
  instructions: string;
}

export interface StrengthMove {
  number: number;
  name: string;
  cue: string;
  wk1_2: string;
  wk3_4: string;
  wk5_8: string;
  defaultSeconds: number;
}

export interface YogaPose {
  number: number;
  name: string;
  cue: string;
  durationLabel: string;
  seconds: number;
}

export interface DoctorStep {
  id: string;
  number: number;
  title: string;
  dueTag: string;
  detail: string;
}

export interface MedicineRow {
  id: string;
  name: string;
  when: string;
  caution: string;
  dose: string;
}

export interface RetestRow {
  id: string;
  test: string;
  when: string;
  bookedDate: string;
}

export const PLAN_META = {
  title: "Tanu's 8-Week Reset",
  goalBadge: 'Goal: −5 kg by 24 Jan',
  subBadge: 'Energy back · Baby-ready body',
  startDate: '2026-11-29',
  endDate: '2027-01-24',
  planMadeDate: '28 Nov 2026',
  labSummary: {
    reportDate: '27 Nov 2026',
    markers: [
      { name: 'TSH', value: '14.96', status: 'High', target: '0.5–2.5 before baby' },
      { name: 'Vitamin B12', value: '110', status: 'Low', target: 'Dairy 3× + doctor course' },
      { name: 'Vitamin D', value: '7.64', status: 'Low', target: '20 min sun + weekly sachet' },
      { name: 'GGT', value: '77', status: 'Elevated', target: 'Avoid unapproved herbs' },
      { name: 'ALP', value: '114', status: 'Elevated', target: 'Ask doctor (bone vs liver)' },
    ],
  },
};

export const DEFAULT_ROUTINE: RoutineItem[] = [
  {
    id: 'r1',
    timeLabel: '8:00 AM',
    notifyTime: '08:00',
    emoji: '💧',
    title: '1 glass water. Thyroid tablet with plain water*',
    subtitle: 'No tea, milk or food for 1 hour after the tablet. (*Only after doctor prescribes it.)',
    reminderEnabled: true,
    category: 'medicine',
    isThyroid: true,
  },
  {
    id: 'r2',
    timeLabel: '8:00–8:45',
    notifyTime: '08:15',
    emoji: '🎒',
    title: 'Get Nitya ready for school',
    subtitle: 'Keep breakfast batter or dough ready the night before',
    reminderEnabled: true,
    category: 'family',
  },
  {
    id: 'r3',
    timeLabel: '9:00 AM',
    notifyTime: '09:00',
    emoji: '🍳',
    title: 'SIT DOWN and eat breakfast, with Shyam',
    subtitle: "Protein + curd + tea with less sugar. Never skip. Don't eat while cooking",
    highlighted: true,
    reminderEnabled: true,
    category: 'meal',
  },
  {
    id: 'r4',
    timeLabel: '9:30–12:00',
    notifyTime: '10:30',
    emoji: '💧',
    title: 'Kitchen & house work · Bottle 1 (1 litre) done',
    subtitle: 'Keep the bottle on the kitchen slab where you can see it',
    reminderEnabled: true,
    category: 'hydration',
  },
  {
    id: 'r5',
    timeLabel: '11:00 AM',
    notifyTime: '11:00',
    emoji: '🍎',
    title: '1 fruit: guava, apple, orange, papaya or pomegranate',
    subtitle: 'Whole fruit only — fibre keeps you full',
    reminderEnabled: true,
    category: 'meal',
  },
  {
    id: 'r6',
    timeLabel: '12:00 PM',
    notifyTime: '12:00',
    emoji: '☀️',
    title: '20 min in sun (face + arms) + 1 glass chaas',
    subtitle: 'Hang clothes or chop veggies on the terrace',
    reminderEnabled: true,
    category: 'hydration',
  },
  {
    id: 'r7',
    timeLabel: '2:00 PM',
    notifyTime: '14:00',
    emoji: '🥗',
    title: 'LUNCH: salad first, then the plate rule + curd',
    subtitle: "Take the doctor's lunch-time tablets here (B12 / Vit D)",
    highlighted: true,
    reminderEnabled: true,
    category: 'meal',
  },
  {
    id: 'r8',
    timeLabel: '2:30 PM',
    notifyTime: '14:30',
    emoji: '🚶‍♀️',
    title: 'Walk 10 minutes, inside the house or on the terrace',
    subtitle: "Don't lie down straight after eating",
    reminderEnabled: true,
    category: 'movement',
  },
  {
    id: 'r9',
    timeLabel: '3:00–4:30',
    notifyTime: '15:00',
    emoji: '🛋️',
    title: 'Rest or chores · nap 20 min max',
    subtitle: 'Short recharge without disturbing night sleep',
    reminderEnabled: false,
    category: 'rest',
  },
  {
    id: 'r10',
    timeLabel: '4:30 PM',
    notifyTime: '16:30',
    emoji: '🍵',
    title: 'Tea + roasted chana / makhana / 5 almonds',
    subtitle: 'Smart crunchy snack — no biscuits or namkeen',
    reminderEnabled: true,
    category: 'meal',
  },
  {
    id: 'r11',
    timeLabel: '5:15–6:00',
    notifyTime: '17:15',
    emoji: '💪',
    title: 'EXERCISE: 30 min brisk walk + 15 min workout',
    subtitle: 'Follow the workout poster. This time is fixed. Tell the family.',
    highlighted: true,
    reminderEnabled: true,
    category: 'movement',
  },
  {
    id: 'r12',
    timeLabel: '6:00 PM',
    notifyTime: '18:00',
    emoji: '💧',
    title: 'Bottle 2 done · bath, relax, time with Nitya',
    subtitle: 'Unwind and stay hydrated',
    reminderEnabled: true,
    category: 'hydration',
  },
  {
    id: 'r13',
    timeLabel: '7:00–10:00',
    notifyTime: '20:30',
    emoji: '🍽️',
    title: 'Kitchen · eat your own dinner by 9:00 PM',
    subtitle: 'Lightest meal of the day. Nothing fried. Kitchen closes after dinner',
    reminderEnabled: true,
    category: 'meal',
  },
  {
    id: 'r14',
    timeLabel: '9:30 PM',
    notifyTime: '21:30',
    emoji: '🚶',
    title: '10 min walk with Shyam, or 5 min Vajrasana',
    subtitle: 'Helps digestion & wind down together',
    reminderEnabled: true,
    category: 'movement',
  },
  {
    id: 'r15',
    timeLabel: '10:15 PM',
    notifyTime: '22:15',
    emoji: '📵',
    title: 'Phone away · warm haldi milk, no sugar (optional)',
    subtitle: 'Calm transition to deep sleep',
    reminderEnabled: true,
    category: 'rest',
  },
  {
    id: 'r16',
    timeLabel: '11:00 PM',
    notifyTime: '23:00',
    emoji: '🌙',
    title: 'Sleep. Sleep is when the body repairs and burns fat',
    subtitle: 'Lights out for hormone balance & fat recovery',
    reminderEnabled: true,
    category: 'rest',
  },
];

export const WEEKLY_HABITS: WeeklyHabit[] = [
  { id: 'h1', emoji: '💊', label: 'Medicines on time', detail: 'thyroid · B12 · Vit D · folic acid' },
  { id: 'h2', emoji: '🍳', label: 'Breakfast at 9, sitting down' },
  { id: 'h3', emoji: '💧', label: '3 bottles of water' },
  { id: 'h4', emoji: '🍎', label: 'Fruit at 11' },
  { id: 'h5', emoji: '☀️', label: '20 min sun' },
  { id: 'h6', emoji: '🥗', label: 'Lunch: salad first + plate rule' },
  { id: 'h7', emoji: '🚶‍♀️', label: '10 min walk after lunch' },
  { id: 'h8', emoji: '💪', label: 'Exercise 5:15 PM', detail: 'walk + workout / yoga' },
  { id: 'h9', emoji: '🥛', label: '3 dairy servings', detail: 'milk · curd · chaas · paneer' },
  { id: 'h10', emoji: '🌙', label: 'Dinner by 9 PM, light' },
  { id: 'h11', emoji: '🚫', label: 'No fried, maida or sugar drink' },
  { id: 'h12', emoji: '😴', label: 'In bed by 11 PM' },
];

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

export const EIGHT_WEEKS: WeekScheduleRow[] = [
  { week: 0, label: 'Start', sundayDate: '2026-11-29', displayDate: '29 Nov' },
  { week: 1, label: 'Week 1', sundayDate: '2026-12-06', displayDate: '6 Dec' },
  { week: 2, label: 'Week 2', sundayDate: '2026-12-13', displayDate: '13 Dec' },
  { week: 3, label: 'Week 3', sundayDate: '2026-12-20', displayDate: '20 Dec' },
  {
    week: 4,
    label: 'Week 4',
    sundayDate: '2026-12-27',
    displayDate: '27 Dec',
    milestone: {
      title: 'Week 4 Goal',
      weightTarget: '−2 to −3 kg',
      waistTarget: '−3 cm',
      energyTarget: '6+',
      ticksTarget: '60+',
      emoji: '🎯',
    },
  },
  { week: 5, label: 'Week 5', sundayDate: '2027-01-03', displayDate: '3 Jan' },
  { week: 6, label: 'Week 6', sundayDate: '2027-01-10', displayDate: '10 Jan' },
  { week: 7, label: 'Week 7', sundayDate: '2027-01-17', displayDate: '17 Jan' },
  {
    week: 8,
    label: 'Week 8',
    sundayDate: '2027-01-24',
    displayDate: '24 Jan',
    milestone: {
      title: 'Week 8 Goal',
      weightTarget: '−4 to −6 kg',
      waistTarget: '−5 to −7 cm',
      energyTarget: '8+',
      ticksTarget: '65+',
      emoji: '🏆',
    },
  },
];

export const HONEST_TRUTHS = [
  {
    title: '½ to ¾ kg a week is real fat loss.',
    body: 'Faster than that is mostly water and muscle, and it comes back.',
  },
  {
    title: "Some weeks the scale won't move.",
    body: 'Periods, salt or new exercise can hide fat loss. Check the waist number too.',
  },
  {
    title: 'Treating the thyroid helps a lot.',
    body: 'Once TSH comes down, energy and weight loss usually get easier.',
  },
  {
    title: "Final goal ≈ 55–57 kg (healthy for 5'2\").",
    body: "Reached slowly before pregnancy, with the doctor's okay. 47 kg isn't needed.",
  },
];

export const TANU_PORTIONS = [
  { item: 'Roti (medium, no ghee on top)', amount: '2' },
  { item: 'Rice (cooked)', amount: '1 katori' },
  { item: 'Dal / rajma / chhole', amount: '1 big katori' },
  { item: 'Sabzi', amount: '1–2 katori' },
  { item: 'Paneer', amount: '60–80 g' },
  { item: 'Oil for her food, whole day', amount: '3 tsp' },
  { item: 'Ghee, whole day', amount: '1 tsp' },
];

export const GOLDEN_RULES = [
  'Salad first, then the rest',
  'Sit and eat. No eating while cooking',
  'Stop at 80% full (no "thoda aur")',
  'Kitchen closes after dinner',
];

export const EVERY_SINGLE_DAY = [
  '🥛 Dairy 3 times (milk, curd, chaas, paneer). B12 + calcium',
  '🧂 Iodised salt only (needed for the thyroid)',
  '🌻 1 tbsp seed mix (alsi, sunflower, til) on curd or salad',
  '🍎 2 fruits, whole. Not juice',
  '💪 Protein in every meal',
];

export const WEEKLY_MENU: DayMenu[] = [
  {
    day: 'MON',
    fullDay: 'Monday',
    breakfast: { title: 'Paneer moong chilla (2)', note: '+ green chutney + tea' },
    lunch: { title: 'Rajma + 1 katori rice', note: '+ big salad + curd' },
    snack: { title: 'Roasted chana', note: '1 handful + tea' },
    dinner: { title: 'Lauki chana dal + 2 roti', note: '+ cucumber raita' },
  },
  {
    day: 'TUE',
    fullDay: 'Tuesday',
    breakfast: { title: 'Poha with peas + peanuts', note: '+ 1 katori curd' },
    lunch: { title: 'Palak paneer + 2 roti', note: '+ salad' },
    snack: { title: 'Masala makhana', note: 'See Star Recipe #4' },
    dinner: { title: 'Veg moong dal khichdi', note: '+ curd + roasted papad' },
  },
  {
    day: 'WED',
    fullDay: 'Wednesday',
    breakfast: { title: '1 paneer paratha', note: 'on tawa, ½ tsp ghee + curd' },
    lunch: { title: 'Dal chawal + gajar-matar', note: '+ salad + curd' },
    snack: { title: 'Sprouts chaat', note: 'lemon + chaat masala' },
    dinner: { title: 'Satvic paneer bhurji', note: '+ 1 roti + tomato soup' },
  },
  {
    day: 'THU',
    fullDay: 'Thursday',
    breakfast: { title: 'Besan veggie chilla (2)', note: '+ curd + tea' },
    lunch: { title: 'Kadhi + small rice', note: '+ beans / bhindi + salad' },
    snack: { title: 'Chaas + 5 almonds', note: '+ 2 walnut halves' },
    dinner: { title: 'Namkeen veg dalia', note: '+ curd' },
  },
  {
    day: 'FRI',
    fullDay: 'Friday',
    breakfast: { title: 'Veg paneer sandwich', note: 'no-maida bread + hung curd spread' },
    lunch: { title: 'Lauki chana dal + 2 roti', note: '+ aloo-gajar (more gajar) + curd' },
    snack: { title: 'Roasted peanuts', note: 'small handful + tea' },
    dinner: { title: 'Mixed veg + moong dal', note: '+ 2 roti' },
  },
  {
    day: 'SAT',
    fullDay: 'Saturday',
    breakfast: { title: 'Veggie curd rice', note: 'small portion, jeera-rai tadka + peanuts' },
    lunch: { title: 'Chhole + 1 roti', note: 'or small rice + salad + curd' },
    snack: { title: 'Masala makhana', note: '+ tea' },
    dinner: { title: '🍽️ Eating out night', note: 'follow Smart Swaps rules, or tawa paneer tikka at home' },
  },
  {
    day: 'SUN',
    fullDay: 'Sunday',
    breakfast: { title: '🍕 Pizza bread', note: 'hung curd + paneer + veggies + a little mozzarella' },
    lunch: { title: "Family's favourite", note: 'any dish, same plate rule' },
    snack: { title: 'Fruit chaat', note: 'with chaat masala' },
    dinner: { title: 'Methi / palak dal', note: '+ 2 roti + seasonal sabzi' },
  },
];

export const SMART_SWAPS: SmartSwap[] = [
  { from: 'Processed cheese slices', to: 'Hung curd spread, or grated paneer' },
  { from: 'Zero-sugar cola / Coolberg every day', to: 'Nimbu-pudina fizz or masala chaas (keep cola for 2 times a week)' },
  { from: 'Fruit juice', to: 'Whole fruit (the fibre keeps you full)' },
  { from: 'Namkeen or biscuits with tea', to: 'Roasted chana, makhana or peanuts' },
  { from: 'Ghee spread on top of paratha', to: 'Tawa-cooked, ½ tsp ghee, with curd' },
  { from: 'Big plate of rice', to: '1 katori rice + extra dal + salad' },
  { from: 'Aloo-heavy sabzi', to: 'More gajar, matar, beans; a few aloo pieces' },
  { from: 'Tasting bites while cooking', to: 'Keep a cucumber or carrot to munch' },
  { from: 'Mithai craving', to: '1 date + ½ walnut, or fruit with curd and cinnamon' },
];

export const STAR_RECIPES: Recipe[] = [
  {
    id: 'rec1',
    number: 1,
    title: 'Paneer Moong Chilla',
    tag: 'High protein breakfast',
    instructions:
      'Soak 1 cup moong dal for 4 hrs (or overnight). Grind with ginger, green chilli, jeera and salt. Spread thin on a non-stick tawa with ½ tsp oil. Fill with grated paneer, coriander and chaat masala. Fold. Serve with green chutney.',
  },
  {
    id: 'rec2',
    number: 2,
    title: 'Hung Curd Spread',
    tag: 'Replaces cheese · creamy',
    instructions:
      'Hang 2 cups curd in a muslin cloth for 3–4 hrs. Mix in black pepper, oregano or chilli flakes, salt and finely chopped capsicum. Use it in sandwiches and on pizza bread instead of processed cheese. Keeps 3 days in the fridge.',
  },
  {
    id: 'rec3',
    number: 3,
    title: 'Satvic Paneer Bhurji',
    tag: '10 minutes · dinner star',
    instructions:
      '1 tsp ghee, jeera, hing, grated ginger. Add chopped tomato and capsicum, then haldi and salt. Cook 3 min. Add 100 g crumbled paneer, kasuri methi and a pinch of garam masala. Cook 2 min. Finish with coriander.',
  },
  {
    id: 'rec4',
    number: 4,
    title: 'Masala Makhana',
    tag: 'Replaces namkeen',
    instructions:
      'Roast 2 cups makhana in 1 tsp ghee on low flame for 5–6 min until crunchy. Toss with haldi, black pepper, kala namak and chaat masala. Cool and store in a jar for the whole week.',
  },
  {
    id: 'rec5',
    number: 5,
    title: 'Sprouts Chaat',
    tag: 'Protein + fibre snack',
    instructions:
      '1 katori boiled moong sprouts + chopped tomato, cucumber and pomegranate. Add lemon, roasted jeera, kala namak, green chilli and coriander. Sprout moong at home: soak overnight, then tie in a cloth for 1 day.',
  },
  {
    id: 'rec6',
    number: 6,
    title: 'Nimbu-Pudina Fizz',
    tag: 'Replaces cola',
    instructions:
      'Chilled soda water + juice of ½ lemon + kala namak + a pinch of roasted jeera + a few crushed mint leaves + ice. Zero sugar, real taste. Make it in a nice glass. It feels like a treat.',
  },
];

export const MOVE_WEEK_SPLIT = [
  { day: 'MON', type: 'strength', label: 'Walk + Strength' },
  { day: 'TUE', type: 'yoga', label: 'Walk + Yoga' },
  { day: 'WED', type: 'strength', label: 'Walk + Strength' },
  { day: 'THU', type: 'yoga', label: 'Walk + Yoga' },
  { day: 'FRI', type: 'strength', label: 'Walk + Strength' },
  { day: 'SAT', type: 'yoga', label: 'Walk + Yoga' },
  { day: 'SUN', type: 'rest', label: 'Family walk or rest' },
] as const;

export const MOVE_PHASES = [
  { id: '1-2', label: 'Weeks 1–2 · Start', walk: '25 min, comfortable', steps: 6000, strength: '2 rounds', rounds: 2 },
  { id: '3-4', label: 'Weeks 3–4 · Build', walk: '30–35 min, brisk', steps: 7500, strength: '3 rounds', rounds: 3 },
  { id: '5-8', label: 'Weeks 5–8 · Strong', walk: '40 min, brisk', steps: 9000, strength: '3 rounds, more reps', rounds: 3 },
] as const;

export const STRENGTH_MOVES: StrengthMove[] = [
  { number: 1, name: 'Chair Squat', cue: 'Sit down on a chair slowly, then stand up. Arms forward, chest up.', wk1_2: '10 reps', wk3_4: '12 reps', wk5_8: '15 reps', defaultSeconds: 45 },
  { number: 2, name: 'Wall Push-up', cue: 'Hands on the wall, shoulder-width. Bring your chest to the wall, then push back.', wk1_2: '10 reps', wk3_4: '12 reps', wk5_8: '15 (kitchen slab)', defaultSeconds: 45 },
  { number: 3, name: 'Glute Bridge', cue: 'Lie on your back, knees bent. Lift your hips up, squeeze for 2 sec, lower slowly.', wk1_2: '12 reps', wk3_4: '15 reps', wk5_8: '20 reps', defaultSeconds: 50 },
  { number: 4, name: 'Standing March', cue: 'Lift your knees to hip height and swing your arms. Go fast.', wk1_2: '30 sec', wk3_4: '45 sec', wk5_8: '60 sec', defaultSeconds: 45 },
  { number: 5, name: 'Bird-Dog', cue: 'On hands and knees. Stretch your right arm and left leg out, hold 3 sec. Switch sides.', wk1_2: '6 each side', wk3_4: '8 each side', wk5_8: '10 each side', defaultSeconds: 60 },
  { number: 6, name: 'Side Leg Raise', cue: 'Lie on your side. Lift your top leg slowly, then lower. Switch sides.', wk1_2: '10 each side', wk3_4: '12 each side', wk5_8: '15 each side', defaultSeconds: 60 },
  { number: 7, name: 'Knee Plank', cue: 'On forearms and knees, body in a straight line, tummy tight. Breathe.', wk1_2: '15 sec', wk3_4: '20 sec', wk5_8: '30 sec', defaultSeconds: 20 },
];

export const YOGA_POSES: YogaPose[] = [
  { number: 1, name: 'Tadasana with arms up', cue: 'Stand tall, stretch your arms up, rise on your toes. 5 slow breaths.', durationLabel: '3 times', seconds: 60 },
  { number: 2, name: 'Cat-Cow', cue: 'On hands and knees. Breathe in, arch the back down. Breathe out, round it up.', durationLabel: '10 rounds', seconds: 90 },
  { number: 3, name: 'Bhujangasana (Cobra)', cue: 'Lie on your tummy and lift your chest using your back. Keep shoulders down.', durationLabel: '3 × 15 sec', seconds: 60 },
  { number: 4, name: 'Setu Bandhasana (Bridge)', cue: 'Same as glute bridge, but hold at the top and breathe.', durationLabel: '3 × 15 sec', seconds: 60 },
  { number: 5, name: 'Balasana (Child pose)', cue: 'Sit back on your heels, forehead down, arms forward. Relax.', durationLabel: '1 minute', seconds: 60 },
  { number: 6, name: 'Anulom-Vilom', cue: 'Sit straight and breathe in and out through one nostril at a time, slowly.', durationLabel: '5 minutes', seconds: 300 },
];

export const DOCTOR_STEPS: DoctorStep[] = [
  {
    id: 'doc1',
    number: 1,
    title: 'Home pregnancy test',
    dueTag: 'TODAY',
    detail: 'Use a urine card with the first morning urine. If positive, see a gynaecologist within days, because the thyroid needs quick treatment in pregnancy.',
  },
  {
    id: 'doc2',
    number: 2,
    title: 'Thyroid doctor (Endocrinologist)',
    dueTag: 'BY 5 DEC',
    detail: 'An MD Medicine doctor is also fine. Take this report. Say clearly: "We are planning a baby next year."',
  },
  {
    id: 'doc3',
    number: 3,
    title: 'Tests to ask about',
    dueTag: 'THE DOCTOR DECIDES',
    detail: "Repeat TSH + Free T4 + Anti-TPO · Homocysteine · Anti-intrinsic factor antibodies · Ferritin / iron · Folate · PTH · Ultrasound abdomen (liver, gallbladder) · Celiac test (tTG-IgA) if the doctor feels it's needed.",
  },
  {
    id: 'doc4',
    number: 4,
    title: 'Gynaecologist: pre-pregnancy visit',
    dueTag: 'IN DECEMBER',
    detail: 'When to start folic acid · Are periods regular? (if not, ask about PCOS) · Rubella immunity · Blood group.',
  },
  {
    id: 'doc5',
    number: 5,
    title: 'Tell every doctor about all medicines',
    dueTag: 'EVERY VISIT',
    detail: "Including ayurvedic or herbal products, acidity tablets and any vitamin. Don't start new herbs on your own: liver enzymes are already a little high.",
  },
];

export const DOCTOR_QUESTIONS: string[] = [
  'Do I need a thyroid tablet now? Which dose, and what time should I take it?',
  'What TSH should I reach before we try for a baby? (Usually 0.5–2.5)',
  'Is my B12 low from food or from poor absorption? Injections or tablets? For how long?',
  'Which Vitamin D course? Do I need calcium too?',
  'Could my high ALP be from bones (low Vitamin D) and not the liver?',
  'When should I start folic acid, and how much?',
  'When should each test be repeated?',
];

export const DEFAULT_MEDICINES: MedicineRow[] = [
  {
    id: 'med1',
    name: 'Thyroid tablet',
    when: '8:00 AM, empty stomach, plain water only',
    caution: 'No tea, milk or food until 9:00 AM. Never stop it on your own.',
    dose: '',
  },
  {
    id: 'med2',
    name: 'Vitamin B12',
    when: 'With breakfast or lunch',
    caution: 'Or injections, as the doctor says',
    dose: '',
  },
  {
    id: 'med3',
    name: 'Vitamin D (weekly sachet)',
    when: 'Every Sunday with lunch',
    caution: 'Mix in milk or take with a meal that has some ghee',
    dose: '',
  },
  {
    id: 'med4',
    name: 'Calcium / Iron (if given)',
    when: '2 PM or night',
    caution: 'Keep 4 hours away from the thyroid tablet',
    dose: '',
  },
  {
    id: 'med5',
    name: 'Folic acid',
    when: 'As the gynaecologist says',
    caution: 'Pre-pregnancy essential',
    dose: '',
  },
];

export const DEFAULT_RETESTS: RetestRow[] = [
  { id: 'rt1', test: 'TSH + Free T4', when: '6–8 weeks after starting the thyroid tablet (around late Jan)', bookedDate: '' },
  { id: 'rt2', test: 'Vitamin B12', when: 'After 2–3 months (around Feb)', bookedDate: '' },
  { id: 'rt3', test: 'Liver test (LFT)', when: 'After 2–3 months (around Feb)', bookedDate: '' },
  { id: 'rt4', test: 'Vitamin D', when: 'After the 12-week course (around Mar)', bookedDate: '' },
];
