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

## Where things are
- `app/page.js`: the page that lists every card in order
- `components/cards/`: one file per card (Goals, Why, Time, Today, Goal step, Guide, Progress, About)
- `app/api/health/route.js`: the health check
- `lib/config.js`: settings read from the environment
- `lib/choices.js`: preset goals, time and energy choices
- `docs/MILESTONES.md`: the 10-milestone plan
