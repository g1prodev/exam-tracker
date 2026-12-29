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
2. Copy `.env.example` to `.env.local` and fill in the project URL and server-only service role key (Settings / API Keys).
3. Restart the Next.js server. For deployment, set the same server-only environment variables in your hosting dashboard.

The server API stores progress under a randomly generated 256-bit device key kept in localStorage. The database table is not accessible directly to anonymous clients. Keep the service role key secret; never prefix it with NEXT_PUBLIC_. No account is required. Different browsers have independent progress; clearing browser storage loses access to the old device record. For public deployment, consider API rate limiting to protect database quota. Local progress remains available if cloud sync fails; use Retry sync after restoring connectivity. Task completion marks corresponding units complete, but unchecking a task does not undo unit completion.

The study plan is in `app/data.js`. Times are suggested estimates, not verified study durations. Exam dates are based on the supplied schedules; confirm codes and times on your admit card.
# exam-tracker
