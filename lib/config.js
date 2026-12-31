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

  // Emails that get the admin role, separated by commas.
  adminEmails: (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),

  // True on the live site on Vercel. The stand-in sign-in is turned off there.
  isLiveSite: process.env.VERCEL_ENV === "production",
};

// "supabase" when Supabase keys are set, otherwise "standin".
export function authMode() {
  return config.supabaseUrl && config.supabaseAnonKey ? "supabase" : "standin";
}
