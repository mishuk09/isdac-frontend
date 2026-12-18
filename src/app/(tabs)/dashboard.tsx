import { Redirect } from "expo-router";
import { Dashboard } from "@/components/dashboard";
import { useAuth } from "@/store/auth-store";
import { isAdmin } from "@/utils/role";

// Dashboard tab, only for admins. The super admin sees all zones and a zone admin sees one.
export default function DashboardTab() {
  const user = useAuth((state) => state.user);
  if (!isAdmin(user)) return <Redirect href="/" />;
  return <Dashboard zone={user?.adminZone?.id} />;
}
