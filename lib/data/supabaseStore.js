// Supabase storage: the "plans" table (see supabase/migrations).
// Each person can only read and change their own row (row level security).
import { supabaseServer } from "@/lib/supabase/server";

export async function getPlan(userId) {
  const supabase = await supabaseServer();
  const { data, error } = await supabase
    .from("plans")
    .select("goals, why, time_choice, updated_at")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { goals: data.goals, why: data.why, time: data.time_choice, updatedAt: data.updated_at };
}

export async function savePlan(userId, plan) {
  const supabase = await supabaseServer();
  const row = {
    user_id: userId,
    goals: plan.goals,
    why: plan.why,
    time_choice: plan.time,
    updated_at: new Date().toISOString(),
  };
  const { error } = await supabase.from("plans").upsert(row);
  if (error) throw error;
  return { ...plan, updatedAt: row.updated_at };
}
