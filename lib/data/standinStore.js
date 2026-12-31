// Stand-in storage for your own computer, used when Supabase isn't set up.
// Plans are kept in a file: .data/plans.json (not committed to GitHub).
import { promises as fs } from "fs";
import path from "path";

const FILE = path.join(process.cwd(), ".data", "plans.json");

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {}; // no file yet
  }
}

export async function getPlan(userId) {
  const all = await readAll();
  return all[userId] || null;
}

export async function savePlan(userId, plan) {
  const all = await readAll();
  all[userId] = { ...plan, updatedAt: new Date().toISOString() };
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(all, null, 2));
  return all[userId];
}
