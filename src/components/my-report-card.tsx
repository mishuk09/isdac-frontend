import { router } from "expo-router";
import { MenuRow } from "@/components/menu-row";
import { useRefresh } from "@/hooks/use-refresh";
import { useAuth } from "@/store/auth-store";
import { useReports } from "@/store/report-store";
import { getMonthStat } from "@/utils/report";

type Props = {
  /** Also show how much of this month is reported */
  showMonth?: boolean;
};

/** Row that shows whether today's report is submitted and opens My Report. */
export function MyReportCard({ showMonth = false }: Props) {
  const isLoggedIn = useAuth((state) => state.user !== null);

  return isLoggedIn ? (
    <TodayStatus showMonth={showMonth} />
  ) : (
    <MenuRow
      label="My Report"
      icon="assignment"
      note="Log in to submit your daily report"
      onPress={() => router.push("/login")}
    />
  );
}

function TodayStatus({ showMonth }: Required<Props>) {
  const { today, load } = useReports();
  useRefresh(load);

  const status = today?.report ? "Today's report is submitted" : "Today's report is not submitted yet";
  return (
    <MenuRow
      label="My Report"
      icon={today?.report ? "assignment_turned_in" : "assignment"}
      note={today ? status : "Submit your daily report"}
      stat={showMonth && today ? getMonthStat(today.monthCount, today.date) : undefined}
      onPress={() => router.push("/reports")}
    />
  );
}
