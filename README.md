# Abdurraheem's Prep Room

A personal JAMB / WAEC / NECO CBT practice app for Abdurraheem, live at **https://abdurraheem-study.vercel.app**.
Built with Next.js, Tailwind and Supabase. See `PLAN.md` for how it works.

It is a copy of **Rahmah's Prep Room** with its own name and colours (navy + amber). The two apps **share one Supabase
project**: the same question bank, and the same sign-in system. Each person's tests, scores and streak are private to
their own account.

- His name, the app name and the greeting emoji are in `lib/brand.ts`.
- The colours are the tokens at the top of `app/globals.css` (light and dark).
- After changing the logo colours, run `npm run icons` to redraw the phone home-screen icons.

## Set up (once)

The database is already set up by Rahmah's app, so `0001`–`0003` don't need running again. Just:

1. **Mathematics**: in the Supabase SQL Editor, run `supabase/migrations/0004_mathematics.sql` once, **then** the
   whole of `supabase/seed.sql` (600 questions, including the 100 Mathematics ones). Order matters: the seed fails
   on the maths questions if the migration hasn't run. If Supabase shows "Potential issue detected", choose
   **Run without RLS** (it's a false alarm; this SQL creates no tables).
2. **Supabase → Authentication → URL Configuration → Redirect URLs**: add
   `https://abdurraheem-study.vercel.app/auth/callback`. Without it, "Forgot password?" emails open the wrong page.
   (Keep Rahmah's address there too.)
3. In Vercel, set the environment variables below. Use **the same Supabase values as Rahmah's app**.
4. Open the app and use **Create account** with his email. His profile is named Abdurraheem automatically.

## Environment variables

Set these in Vercel (**Project → Settings → Environment Variables**) and in `.env.local` for running it on your computer:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Same as Rahmah's app |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Same as Rahmah's app |
| `SUPABASE_SERVICE_ROLE_KEY` | Same as Rahmah's app. Keep it private: never commit it or put it in a `NEXT_PUBLIC_` variable. |
| `TEST_TOKEN_SECRET` | A new long random string for this app, e.g. the output of `openssl rand -hex 32` |
| `ALLOWED_EMAILS` | **His email only.** Because the apps share accounts, also make sure Rahmah's app has `ALLOWED_EMAILS` set to her email, so each person can only use their own app. |
| `ADMIN_EMAILS` | Optional. Comma-separated emails that may open the admin dashboard at `/admin`. They can always create an account and sign in, even when `ALLOWED_EMAILS` is set. |

## Study reminders

Optional. A notification on the phone at a chosen time (Nigeria), only on days without a test. Set it up once for both apps:

1. Run `supabase/migrations/0005_reminders.sql`, then `0006_reminder_minutes.sql`, in the Supabase SQL editor.
2. Add `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` and `REMINDER_SECRET` (see `.env.example`) to **both** Vercel projects, with the same values, then redeploy both.
3. Put your `REMINDER_SECRET` into `supabase/reminders-schedule.sql` **in the SQL editor** (not in the file, which is on GitHub) and run it.
4. On each phone, open the app and tap **Turn on**.

Students change their time in Settings. The admin can change it, turn it off or send a test from the student's page in `/admin`.

## Study notes

The **Study** tab has notes for every subject, read from `data/notes/`. To replace them, run
`node scripts/import-notes.mjs path/to/notes.json`, then `npm test` to check them, and deploy. No database change is needed.

The **JAMB 2027 novel**, *Wounds to Wings*, has its own study guide at `/study/wounds-to-wings` (`data/notes/novel.json`, written
in our own words from the book, not the book's text), and 72 practice questions in the English bank labelled
"JAMB 2027 novel (practice)". To put the questions live, run `supabase/seed.sql` again in the Supabase SQL editor.

## Admin dashboard

Open `/admin` on the site (e.g. `https://abdurraheem-study.vercel.app/admin`) and sign in with an email listed in `ADMIN_EMAILS`.
Use your own email, not a student's: every other account is treated as a student. The first time, use **Create an account**.

It shows every student on the shared Supabase project, so Abdurraheem and Rahmah appear in either app's dashboard:
time spent (the total time of submitted tests), tests taken, average and best scores, streaks, minutes per day,
score per test, averages per subject, and every test question by question. Anyone else who opens `/admin` gets a 404.

## Deploy to Vercel

Push this folder to its own GitHub repository, import it at vercel.com/new, add the environment variables above and deploy.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Vitest: scoring, mix/shuffle, streak
npm run typecheck
```

Design previews with sample data (no Supabase needed): `/dev/home`, `/dev/setup`, `/dev/test`, `/dev/results`, `/dev/review`, `/dev/progress`, `/dev/settings`. They're turned off in production unless `ENABLE_PREVIEW=1`.

The question bank (`questions.json`, `supabase/seed.sql`) and the migrations are kept in step with Rahmah's app. If you
add questions, add them there and run the seed once; both apps see them.
