import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { LoadStatus } from "@/components/load-status";
import { MemberList } from "@/components/member-list";
import { SegmentedControl } from "@/components/segmented-control";
import { ZoneOverview } from "@/components/zone-overview";
import { spacing } from "@/constants/layout";
import { useRefresh } from "@/hooks/use-refresh";
import { useTheme } from "@/hooks/use-theme";
import { useReports } from "@/store/report-store";

/**
 * Numbers and members of one zone. Without `zone` it shows all zones.
 * The super admin and the zone admins use this same dashboard.
 */
export function Dashboard({ zone }: { zone?: string }) {
  const theme = useTheme();
  const [tab, setTab] = useState<"overview" | "members">("overview");
  const { form, today, hasError, load } = useReports();
  useRefresh(load);

  return (
    <View style={[styles.page, { backgroundColor: theme.background }]}>
      <View style={styles.tabs}>
        <SegmentedControl
          options={[
            { value: "overview", label: "Overview" },
            { value: "members", label: "Members" },
          ]}
          value={tab}
          onChange={setTab}
        />
      </View>
      {tab === "members" && <MemberList zone={zone} />}
      {tab === "overview" &&
        (form && today ? (
          <ZoneOverview zone={zone} fields={form.dailyFields} today={today.date} />
        ) : (
          <LoadStatus hasError={hasError} onRetry={load} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  tabs: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
});
