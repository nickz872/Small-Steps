// /sign-in  Sign in with an emailed link. No passwords.
import { authMode } from "@/lib/config";
import SignInForm from "./SignInForm";

export const dynamic = "force-dynamic";

export default async function SignInPage({ searchParams }) {
  const params = await searchParams;
  const mode = authMode();
  const standin = mode === "standin";

  return (
    <main>
      <section className="card">
        <h1>Sign in</h1>
        <p>We'll email you a link. No password needed.</p>
        {params?.error === "link" && <p className="note">That link didn't work. Please ask for a new one.</p>}
        {mode === "off" ? <p>Sign-in isn't set up yet.</p> : <SignInForm />}
        {standin && (
          <p className="note">Stand-in sign-in: Supabase isn't set up yet, so no email is sent and you're signed in right away.</p>
        )}
        <p><a href="/">Back to the app</a></p>
      </section>
    </main>
  );
}
