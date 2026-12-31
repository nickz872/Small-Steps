// Roles: "admin" for the WebHub Apps team (emails listed in ADMIN_EMAILS),
// "member" for everyone else.
import { config } from "@/lib/config";

export function roleFor(email) {
  if (!email) return null;
  return config.adminEmails.includes(email.toLowerCase()) ? "admin" : "member";
}
