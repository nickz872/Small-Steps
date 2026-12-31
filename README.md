# Small-Steps
Small steps at the time to achieve big goals is an app buoy with love not as a substitute for mental health professional advice but as a complement towards the effort to be better. 

Created by The team of WebHub Apps.

## What it is
A free app that guides and motivates you toward goals you choose, at your own pace. No payments, no ads.

## Run it on a computer
1. Install Node.js 22 or newer.
2. `npm install`
3. `npm run dev`, then open http://localhost:3000
4. Health check: http://localhost:3000/api/health

The app builds and runs with no keys. To add keys later, copy `.env.example` to `.env.local` and fill them in. Never commit `.env.local`.

## Saving your plan
- Signed-in people's goals, why and time are saved when they press Next or Show my steps.
- With Supabase: run the SQL in `supabase/migrations/` once in the Supabase SQL editor. Each person can only see their own plan.
- Without Supabase (your own computer): plans are kept in `.data/plans.json`, which is not committed.

## Sign-in
- With Supabase keys set: people sign in with a link sent to their email (no passwords).
- Without them: a stand-in sign-in lets you type any email and go straight in, for building and testing. It only works while developing on your own computer (`npm run dev`) and is off everywhere else.
- Emails listed in `ADMIN_EMAILS` get the admin role and can open `/admin`. Everyone else is a member.

## Where things are
- `app/page.js`: the page that lists every card in order
- `components/cards/`: one file per card (Goals, Why, Time, Today, Goal step, Guide, Progress, About)
- `app/api/health/route.js`: the health check
- `app/sign-in/`, `app/api/auth/`, `app/auth/callback/`: sign-in and sign-out
- `lib/auth/`: who is signed in, and their role
- `app/admin/page.js`: the admin page
- `components/CardDeck.js`: holds your plan while you use the app and shows the cards
- `lib/plan.js`: checks a plan (1 to 3 goals, your why, time per day)
- `lib/data/`: where plans are saved (Supabase, or a stand-in file on your own computer)
- `app/api/plan/route.js`: load and save your plan
- `supabase/migrations/`: the database tables to create in Supabase
- `lib/config.js`: settings read from the environment
- `lib/choices.js`: preset goals, time and energy choices
- `docs/MILESTONES.md`: the 10-milestone plan
