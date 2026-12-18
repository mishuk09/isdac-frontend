import type { User } from "@/store/auth-store";

/** Zone admins and super admins can open the dashboard. */
export function isAdmin(user: User | null) {
  return user?.role === "admin" || user?.role === "super_admin";
}

/** The role as text, such as "Admin of Johor". */
export function getRoleName({ role, adminZone }: User) {
  if (role === "super_admin") return "Super admin";
  if (role === "admin") return adminZone ? `Admin of ${adminZone.name}` : "Admin";
  return "Member";
}
