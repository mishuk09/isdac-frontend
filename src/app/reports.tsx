import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { LoadStatus } from "@/components/load-status";
import { MonthView } from "@/components/month-view";
import { Screen } from "@/components/screen";
import { SegmentedControl } from "@/components/segmented-control";
import { TodayReport } from "@/components/today-report";
import { reportTabs, type ReportTab } from "@/constants/report-tabs";
import { useRefresh } from "@/hooks/use-refresh";
import { useAuth } from "@/store/auth-store";
import { useReports } from "@/store/report-store";

// My Report screen. Only for logged-in people.
export default function Reports() {
  const user = useAuth((state) => state.user);
  if (!user) return <Redirect href="/login" />;
  return <MyReport />;
}

function MyReport() {
  // A notification can open another part, such as /reports?tab=summary
  const params = useLocalSearchParams<{ tab?: string }>();
  const startTab = reportTabs.find(({ value }) => value === params.tab)?.value ?? "today";
  const [tab, setTab] = useState<ReportTab>(startTab);
  const { form, today, hasError, load } = useReports();
  useRefresh(load);

  return (
    <Screen>
      <SegmentedControl options={[...reportTabs]} value={tab} onChange={setTab} />
      {form && today ? (
        <>
          {/* Hidden instead of removed, so unsaved answers stay when the tab changes.
              The key starts an empty form when a new day begins. */}
          <View style={tab !== "today" && styles.hidden}>
            <TodayReport key={today.date} fields={form.dailyFields} today={today} />
          </View>
          {tab !== "today" && <MonthView tab={tab} form={form} today={today.date} />}
        </>
      ) : (
        <LoadStatus hasError={hasError} onRetry={load} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hidden: { display: "none" },
});
