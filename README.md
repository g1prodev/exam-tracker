# Exam tracker
Minimal Next.js App Router website for the Dec 30–Jan 21 study plan. Includes date-wise tasks, 50 units, priority subjects and exam calendar. No login or signup.

## Run locally
Requires Node.js 20.9+.

```sh
npm install
npm run dev
```
Open http://localhost:3000. Works with browser storage before configuring Supabase.

## Supabase setup
1. Create a Supabase project and run `supabase.sql` in its SQL Editor.
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` (Settings / API Keys).
3. Restart the Next.js server. For deployment, set the same server-only environment variables in your hosting dashboard.

Anyone with the link can read and edit the same checklist. Use a dedicated single-user database. The first request combines completed items from existing study_progress rows into one shared row (64 zeros). Original rows remain intact. Pending local completions import when each browser visits. Old unchecked items cannot override completions during import.

Visible tabs refresh every five seconds. Offline edits retry automatically. Concurrent changes to different items merge and the last saved change to a given checkbox wins. Keep the service role key server-only.

The study plan is in `app/data.js`. Times are suggested estimates, not verified study durations. Exam dates are based on the supplied schedules; confirm codes and times on your admit card.
# exam-tracker
# exam-tracker
