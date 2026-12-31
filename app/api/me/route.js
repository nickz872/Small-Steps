// GET /api/me  -> who is signed in: { user: { email, role, mode } } or { user: null }
import { currentUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ user: await currentUser() });
}
