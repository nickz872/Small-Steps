// The line at the top of the app that shows who is signed in.
import { currentUser } from "@/lib/auth/session";
import SignOutButton from "@/components/SignOutButton";

export default async function AccountBar() {
  const user = await currentUser();

  if (!user) {
    return <p className="note"><a href="/sign-in">Sign in</a> to save your goals.</p>;
  }

  return (
    <p className="note">
      Signed in as {user.email} ({user.role}){user.mode === "standin" ? ", stand-in" : ""}.{" "}
      {user.role === "admin" && <a href="/admin">Admin</a>}{" "}
      <SignOutButton />
    </p>
  );
}
