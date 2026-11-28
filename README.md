# TanuHealth — Tanu's 8-Week Reset

A personal, mobile-first health, routine, Satvic nutrition, movement, and medical tracking app crafted from **Tanu's 8-Week Reset** (`29 Nov 2026 → 24 Jan 2027`).

## Highlights
- **Luminous Glassmorphism & Jelly Physics**: Specular glass cards, ambient aurora glow halos, springy jelly checkboxes with radial sparkle bursts, smooth sliding tab views, and Light / Midnight Aurora Dark mode.
- **Editable Daily Routine & Smart Reminders**: All 16 daily checkpoints with full edit/add/delete controls, a live **60-minute Thyroid empty-stomach countdown timer**, daily water/dairy/step trackers, and Web + Capacitor Native Android Local Notifications.
- **Weekly Tick Sheet & 8-Week Progress**: 12 daily habits × 7 days (`62+ ticks = a winning week`), Sunday Morning Check (Weight, Waist, Energy 1–10, Reflection), interactive Weight/Waist trend chart, and local Front/Side Progress Photo comparison (29 Nov vs 24 Jan).
- **Satvic Food Plan**: Visual Tanu Plate diagram, 4 Golden Rules, portion guide, Mon–Sun Satvic menu with Day Swapper, 9 Smart Swaps, Eating Out & Fizzy Drink guides, and 6 Star Recipes + Weekly Seed Mix.
- **Move Plan & Guided Timers**: Mon–Sun Walk/Strength/Yoga split, **Delhi Smog Mode (AQI > 300)**, interactive 15-min Strength circuit timer (auto-scaled for Weeks 1–2 / 3–4 / 5–8), and 15-min Yoga + Anulom-Vilom breathing pacer + 5-min Vajrasana timer.
- **Doctor Checklist & Medicines**: Lab baseline summary (TSH, B12, Vit D, GGT, ALP), 5-step priority checklist, 7 Doctor Q&A cards with note fields, editable Medicine doses, Re-test calendar, and Red Flag safety guide.

## Deploy with AntiGravity / GitHub / Vercel
1. Create a new GitHub repository named `Tanuhealth`.
2. Apply `TanuHealth.patch` (or push this repository):
   ```bash
   git init
   git am TanuHealth.patch
   git branch -M main
   git remote add origin https://github.com/<your-username>/Tanuhealth.git
   git push -u origin main
   ```
3. Import `Tanuhealth` in **Vercel** (Framework: Vite, Build Command: `npm run build`, Output Directory: `dist`).
4. *(Optional)* Create a Supabase project, run `supabase/migrations/001_tanuhealth_schema.sql`, and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Environment Variables. The app works 100% offline via local storage even without Supabase.

## Android APK Build
- **Automatic via GitHub Actions**: Every push to `main` runs `.github/workflows/build-apk.yml` and produces a downloadable `TanuHealth-APK` artifact (`app-debug.apk`).
- **Local Build**:
  ```bash
  npm install
  npm run build
  npx cap add android
  npx cap sync android
  cd android && ./gradlew assembleDebug
  ```
  The APK will be generated at `android/app/build/outputs/apk/debug/app-debug.apk`.
