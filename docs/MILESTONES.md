# Small Steps: the 10 milestones

Built with Bare Skeleton Linear Development, one milestone at a time.
Each milestone is its own pull request.

Rules for the whole build:
- Free for everyone. No payments, pricing, Stripe or paywall anywhere.
- No mental health or mood framing. The app guides people toward goals they choose.
- One red "Call 911" button for emergencies or thoughts of suicide (on About, and in the guide when someone writes words like "want to die"). No other hotlines.
- Credit: "Created by The team of WebHub Apps".

## Phase 1: bare skeleton
1. **Pure skeleton:** every card as plain structure, a `/api/health` route, builds with zero keys. (Done.)
2. **Accounts:** sign in with a magic link (Supabase), plus an admin role for the WebHub Apps team. A stand-in sign-in works on your own computer until Supabase is set up. (Done.)
3. **Data and goal input:** save goals, your why and time per day; the Goals, Why and Time cards work. (This pull request.)
4. **Daily steps engine:** today's energy and time size one step per goal; I did it, Another idea, Not today; the 911 safety check on guide messages.
5. **Full loop with stand-ins:** the whole app works end to end, with a pretend guide in place of OpenAI.

## Phase 2: production and launch
6. **OpenAI guide:** real guide replies from OpenAI, using `OPENAI_API_KEY` from the server only.
7. **Usage limits (in place of Stripe billing):** a daily message limit per person and an overall daily cap, so the free app protects the API costs you cover.
8. **Resilience:** friendly fallbacks when OpenAI is slow or down, retries, error logging.
9. **Security, privacy and SEO:** rate limiting, privacy page, data delete option, page titles and descriptions.
10. **Polish and launch:** the WebHub Apps glass look, one card on screen at a time with the cube-style swipe, then production on Vercel.
