"use client";
// The email box and button on the sign-in page.
import { useState } from "react";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("Sending...");
    const response = await fetch("/api/auth/sign-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const result = await response.json();
    if (result.ok && result.mode === "standin") {
      window.location.href = "/";
      return;
    }
    setMessage(result.ok ? result.message : result.error);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <div className="row">
        <button type="submit">Send me a sign-in link</button>
      </div>
      {message && <p className="note">{message}</p>}
    </form>
  );
}
