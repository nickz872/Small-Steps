// POST /api/auth/sign-out
import { cookies } from "next/headers";
import { authMode } from "@/lib/config";
import { STANDIN_COOKIE } from "@/lib/auth/session";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST() {
  if (authMode() === "supabase") {
    const supabase = await supabaseServer();
    await supabase.auth.signOut();
  } else {
    // Clear the stand-in cookie whatever the mode.
    const cookieStore = await cookies();
    cookieStore.delete(STANDIN_COOKIE);
  }
  return Response.json({ ok: true });
}
