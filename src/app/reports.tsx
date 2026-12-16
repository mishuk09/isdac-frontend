import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { LoadStatus } from "@/components/load-status";
import { MonthPicker } from "@/components/month-picker";
import { MonthSummary } from "@/components/month-summary";
import { ReportHistory } from "@/components/report-history";
import { Screen } from "@/components/screen";
import { SegmentedControl } from "@/components/segmented-control";
import { TodayReport } from "@/components/today-report";
import { spacing } from "@/constants/layout";
import { reportTabs, type ReportTab } from "@/constants/report-tabs";
import { useMonthReport } from "@/hooks/use-month-report";
import { useRefresh } from "@/hooks/use-refresh";
import { useAuth } from "@/store/auth-store";
import { useReports, type ReportForm } from "@/store/report-store";

// My Report screen. Only for logged-in people.
// Open a tab directly with /reports?tab=history
export default function Reports() {
  const user = useAuth((state) => state.user);
  if (!user) return <Redirect href="/login" />;
  return <MyReport />;
}

function MyReport() {
  const params = useLocalSearchParams<{ tab?: ReportTab }>();
  const [tab, setTab] = useState<ReportTab>(params.tab ?? "today");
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
          {tab !== "today" && (
            <MonthView tab={tab} form={form} currentMonth={today.date.slice(0, 7)} />
          )}
        </>
      ) : (
        <LoadStatus hasError={hasError} onRetry={load} />
      )}
    </Screen>
  );
}

type MonthViewProps = { tab: "history" | "summary"; form: ReportForm; currentMonth: string };

// History and monthly summary use the same month and the same data
function MonthView({ tab, form, currentMonth }: MonthViewProps) {
  const [month, setMonth] = useState(currentMonth);
  const { data, hasError, reload, saveAnswer } = useMonthReport(month);

  return (
    <View style={styles.month}>
      <MonthPicker month={month} lastMonth={currentMonth} onChange={setMonth} />
      {!data && <LoadStatus hasError={hasError} onRetry={reload} />}
      {data && tab === "history" && (
        <ReportHistory fields={form.dailyFields} reports={data.reports} />
      )}
      {data && tab === "summary" && (
        <MonthSummary
          form={form}
          data={data}
          canEdit={month === currentMonth}
          saveAnswer={saveAnswer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: { display: "none" },
  month: { gap: spacing.md },
});
