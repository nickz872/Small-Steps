// GET /api/plan  -> your saved plan: { plan } (plan is null if nothing is saved yet)
// PUT /api/plan  body: { goals: [...], why: "...", time: 0 | 1 | 2 } -> saves it
// You must be signed in for both.
import { currentUser } from "@/lib/auth/session";
import { getPlan, savePlan } from "@/lib/data";
import { checkPlan } from "@/lib/plan";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Please sign in." }, { status: 401 });

  try {
    return Response.json({ plan: await getPlan(user.id) });
  } catch {
    return Response.json({ error: "We couldn't load your plan." }, { status: 500 });
  }
}

export async function PUT(request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Please sign in." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const result = checkPlan(body);
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });

  try {
    return Response.json({ plan: await savePlan(user.id, result.plan) });
  } catch {
    return Response.json({ error: "We couldn't save your plan." }, { status: 500 });
  }
}
