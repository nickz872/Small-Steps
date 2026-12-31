// Who is signed in right now?
// Returns { id, email, role, mode } or null when nobody is signed in.
import { cookies } from "next/headers";
import { authMode } from "@/lib/config";
import { roleFor } from "@/lib/auth/roles";
import { supabaseServer } from "@/lib/supabase/server";

// Cookie used by the stand-in sign-in (only when Supabase isn't set up).
export const STANDIN_COOKIE = "ss_standin_email";

export async function currentUser() {
  const mode = authMode();

  if (mode === "supabase") {
    const supabase = await supabaseServer();
    const { data } = await supabase.auth.getUser();
    const user = data?.user;
    return user?.email ? { id: user.id, email: user.email, role: roleFor(user.email), mode } : null;
  }

  // Sign-in is off: never trust any cookie.
  if (mode !== "standin") return null;

  const cookieStore = await cookies();
  const email = cookieStore.get(STANDIN_COOKIE)?.value;
  // The stand-in uses the email as the person's id.
  return email ? { id: email, email, role: roleFor(email), mode } : null;
}
