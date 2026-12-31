// /admin  Only for the WebHub Apps team (emails in ADMIN_EMAILS).
import { currentUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await currentUser();

  if (!user) {
    return (
      <main>
        <section className="card">
          <h1>Admin</h1>
          <p>Please <a href="/sign-in">sign in</a> first.</p>
        </section>
      </main>
    );
  }

  if (user.role !== "admin") {
    return (
      <main>
        <section className="card">
          <h1>Admin</h1>
          <p>This page is only for the WebHub Apps team.</p>
          <p><a href="/">Back to the app</a></p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="card">
        <h1>Admin</h1>
        <p>Signed in as {user.email} (admin).</p>
        <p>(Usage numbers and limits show here from Milestone 7.)</p>
        <p><a href="/">Back to the app</a></p>
      </section>
    </main>
  );
}
