"use client";
// Signs out, then reloads the page.
export default function SignOutButton() {
  async function signOut() {
    await fetch("/api/auth/sign-out", { method: "POST" });
    window.location.href = "/";
  }
  return <button type="button" onClick={signOut}>Sign out</button>;
}
