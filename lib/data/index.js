// Picks where plans are stored: Supabase when it's set up, the stand-in file otherwise.
import { authMode } from "@/lib/config";
import * as supabaseStore from "@/lib/data/supabaseStore";
import * as standinStore from "@/lib/data/standinStore";

function store() {
  return authMode() === "supabase" ? supabaseStore : standinStore;
}

export function getPlan(userId) {
  return store().getPlan(userId);
}

export function savePlan(userId, plan) {
  return store().savePlan(userId, plan);
}
