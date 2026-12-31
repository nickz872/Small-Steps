// The link in the sign-in email opens this address.
// It finishes the sign-in with Supabase, then goes back to the app.
import { NextResponse } from "next/server";
import { authMode } from "@/lib/config";
import { supabaseServer } from "@/lib/supabase/server";

export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (authMode() === "supabase" && code) {
    const supabase = await supabaseServer();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL("/", url.origin));
    }
  }
  return NextResponse.redirect(new URL("/sign-in?error=link", url.origin));
}
