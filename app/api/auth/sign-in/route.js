// POST /api/auth/sign-in   body: { "email": "you@example.com" }
// With Supabase: emails a sign-in link.
// Without Supabase, with "npm run dev" on your own computer only (stand-in): signs you in right away, for building and testing.
import { cookies } from "next/headers";
import { authMode, config } from "@/lib/config";
import { STANDIN_COOKIE } from "@/lib/auth/session";
import { supabaseServer } from "@/lib/supabase/server";

function looksLikeEmail(text) {
  return typeof text === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) && text.length <= 200;
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();

  if (!looksLikeEmail(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  }

  if (authMode() === "supabase") {
    const supabase = await supabaseServer();
    const origin = config.siteUrl || new URL(request.url).origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${origin}/auth/callback` },
    });
    if (error) {
      return Response.json({ ok: false, error: "We couldn't send the link. Please try again." }, { status: 500 });
    }
    return Response.json({ ok: true, mode: "supabase", message: "Check your email for a sign-in link." });
  }

  // Stand-in sign-in only works with "npm run dev" on your own computer.
  if (authMode() !== "standin") {
    return Response.json({ ok: false, error: "Sign-in isn't set up yet." }, { status: 503 });
  }

  const cookieStore = await cookies();
  cookieStore.set(STANDIN_COOKIE, email, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // one week
  });
  return Response.json({ ok: true, mode: "standin", message: "Signed in (stand-in, no email sent)." });
}
