// Stand-in storage for your own computer, used when Supabase isn't set up.
// Plans are kept in a file: .data/plans.json (not committed to GitHub).
import { promises as fs } from "fs";
import path from "path";

const FILE = path.join(process.cwd(), ".data", "plans.json");

// Plans are stored in a Map keyed by the person's id, so odd ids can't clash with built-in object keys.
async function readAll() {
  try {
    return new Map(Object.entries(JSON.parse(await fs.readFile(FILE, "utf8"))));
  } catch {
    return new Map(); // no file yet
  }
}

export async function getPlan(userId) {
  const all = await readAll();
  return all.get(userId) || null;
}

export async function savePlan(userId, plan) {
  const all = await readAll();
  const saved = { goals: plan.goals, why: plan.why, time: plan.time, updatedAt: new Date().toISOString() };
  all.set(userId, saved);
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(Object.fromEntries(all), null, 2));
  return saved;
}
