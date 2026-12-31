// A person's plan: up to 3 goals, their why, and how much time they have most days.
// This file checks a plan before it's saved. It runs on the server and in the browser.
import { TIME_CHOICES } from "@/lib/choices";

export const MAX_GOALS = 3;
export const MAX_GOAL_LENGTH = 60;
export const MAX_WHY_LENGTH = 500;

export const emptyPlan = { goals: [], why: "", time: 1 };

// Returns { ok: true, plan } or { ok: false, error }.
export function checkPlan(input) {
  const goals = Array.isArray(input?.goals) ? input.goals : [];
  const cleanGoals = [];

  for (const goal of goals) {
    const text = String(goal).trim();
    if (!text) continue;
    if (text.length > MAX_GOAL_LENGTH) {
      return { ok: false, error: `Each goal can be up to ${MAX_GOAL_LENGTH} characters.` };
    }
    if (!cleanGoals.includes(text)) cleanGoals.push(text);
  }

  if (cleanGoals.length === 0) return { ok: false, error: "Pick at least one goal." };
  if (cleanGoals.length > MAX_GOALS) return { ok: false, error: `Pick up to ${MAX_GOALS} goals.` };

  const why = String(input?.why ?? "").trim();
  if (why.length > MAX_WHY_LENGTH) {
    return { ok: false, error: `Your why can be up to ${MAX_WHY_LENGTH} characters.` };
  }

  const time = Number(input?.time);
  if (!Number.isInteger(time) || time < 0 || time >= TIME_CHOICES.length) {
    return { ok: false, error: "Pick how much time you have." };
  }

  return { ok: true, plan: { goals: cleanGoals, why, time } };
}
