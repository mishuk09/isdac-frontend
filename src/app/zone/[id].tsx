import { Redirect, Stack, useLocalSearchParams } from "expo-router";
import { Dashboard } from "@/components/dashboard";
import { useServerList } from "@/hooks/use-server-list";
import { useAuth } from "@/store/auth-store";
import { isAdmin } from "@/utils/role";

// One zone, opened from the zone list of the super admin
export default function ZoneScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = useAuth((state) => state.user);
  const zones = useServerList("zones").items;

  if (!isAdmin(user)) return <Redirect href="/" />;
  return (
    <>
      <Stack.Screen options={{ title: zones.find((zone) => zone.id === id)?.name ?? "Zone" }} />
      <Dashboard zone={id} />
    </>
  );
}
