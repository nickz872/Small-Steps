// One place to read settings from the environment.
// Nothing here throws when a value is missing, so the app builds with zero keys.

export const config = {
  appName: "Small Steps",
  credit: "Created by The team of WebHub Apps",

  // True only when an OpenAI key has been added (Milestone 6).
  hasOpenAIKey: Boolean(process.env.OPENAI_API_KEY),

  // Supabase (sign-in). When these are empty the app uses a stand-in sign-in.
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",

  // The app's own address, used in sign-in emails (for example https://smallsteps.example.com).
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",

  // Emails that get the admin role, separated by commas.
  adminEmails: (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),

  // The stand-in sign-in only works on your own computer.
  // On Vercel (preview or live) it is always off, so nobody can fake a sign-in there.
  standinAllowed: !process.env.VERCEL,
};

// "supabase" when Supabase keys are set,
// "standin" on your own computer without them,
// "off" on Vercel without them (nobody can sign in).
export function authMode() {
  if (config.supabaseUrl && config.supabaseAnonKey) return "supabase";
  return config.standinAllowed ? "standin" : "off";
}
