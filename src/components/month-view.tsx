import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { LoadStatus } from "@/components/load-status";
import { MonthPicker } from "@/components/month-picker";
import { MonthSummary } from "@/components/month-summary";
import { ReportHistory } from "@/components/report-history";
import { spacing } from "@/constants/layout";
import { useMonthReport } from "@/hooks/use-month-report";
import type { ReportForm } from "@/store/report-store";
import { countStartedDays } from "@/utils/date";

type Props = {
  tab: "history" | "summary";
  form: ReportForm;
  today: string;
  /** Set this when an admin looks at a member. It also makes everything read only. */
  memberId?: string;
};

/** History and monthly summary of one person. Both use the same month and the same data. */
export function MonthView({ tab, form, today, memberId }: Props) {
  const currentMonth = today.slice(0, 7);
  const [month, setMonth] = useState(currentMonth);
  const { data, hasError, reload, saveAnswer } = useMonthReport(month, memberId);

  return (
    <View style={styles.page}>
      <MonthPicker month={month} lastMonth={currentMonth} onChange={setMonth} />
      {!data && <LoadStatus hasError={hasError} onRetry={reload} />}
      {data && tab === "history" && (
        <ReportHistory fields={form.dailyFields} reports={data.reports} />
      )}
      {data && tab === "summary" && (
        <MonthSummary
          form={form}
          data={data}
          days={countStartedDays(month, today)}
          canEdit={month === currentMonth && !memberId}
          saveAnswer={saveAnswer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: spacing.md },
});
