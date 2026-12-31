// GET /api/health
// A simple check that the app is up. It never shows secret values,
// only whether a key has been set.
import { config } from "@/lib/config";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    status: "ok",
    app: config.appName,
    milestone: 1,
    openaiKeySet: config.hasOpenAIKey,
    time: new Date().toISOString(),
  });
}
