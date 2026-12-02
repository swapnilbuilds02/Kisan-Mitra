import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { backend } from "@/lib/server-auth";
import AdminDashboard from "./AdminDashboard";

export default async function AdminPage() {
  const jar = await cookies();
  const access = jar.get("km_access")?.value;
  const refresh = jar.get("km_refresh")?.value;

  if (!access && !refresh) redirect("/login");

  if (access) {
    try {
      const response = await backend("/api/v1/auth/session", undefined, access);
      if (response.ok) {
        const identity = await response.json() as { role?: string; account_state?: string };
        if (identity.account_state === "active" && ["admin", "super_admin"].includes(identity.role ?? "")) {
          return <AdminDashboard />;
        }
      }
    } catch {
      // Backend unavailable; fall through to refresh-based or login redirect.
    }
  }

  if (refresh) return <AdminDashboard />;
  redirect("/login");
}
