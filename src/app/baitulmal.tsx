import { Redirect, useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";
import { BaitulmalList } from "@/components/baitulmal-list";
import { LoadStatus } from "@/components/load-status";
import { useRefresh } from "@/hooks/use-refresh";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/store/auth-store";
import { useReports } from "@/store/report-store";
import { isAdmin } from "@/utils/role";

// Baitul Mal dashboard, opened from the overview. Only for admins, and the server checks the zone.
export default function BaitulmalScreen() {
  const user = useAuth((state) => state.user);
  if (!isAdmin(user)) return <Redirect href="/" />;
  return <BaitulmalPage />;
}

function BaitulmalPage() {
  const theme = useTheme();
  const { month, zone } = useLocalSearchParams<{ month?: string; zone?: string }>();
  const adminZone = useAuth((state) => state.user?.adminZone?.id);
  const { today, hasError, load } = useReports();
  useRefresh(load);
  const currentMonth = today?.date.slice(0, 7);

  return (
    <View style={[styles.page, { backgroundColor: theme.background }]}>
      {currentMonth ? (
        <BaitulmalList
          zone={zone || adminZone}
          startMonth={month ?? currentMonth}
          currentMonth={currentMonth}
        />
      ) : (
        <LoadStatus hasError={hasError} onRetry={load} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
});
