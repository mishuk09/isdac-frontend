import { router } from "expo-router";
import { MenuRow } from "@/components/menu-row";
import { useRefresh } from "@/hooks/use-refresh";
import { useAuth } from "@/store/auth-store";
import { useReports } from "@/store/report-store";

/** Home page row that shows whether today's report is submitted. */
export function MyReportCard() {
  const isLoggedIn = useAuth((state) => state.user !== null);

  return isLoggedIn ? (
    <TodayStatus />
  ) : (
    <MenuRow
      label="My Report"
      icon="assignment"
      note="Log in to submit your daily report"
      onPress={() => router.push("/login")}
    />
  );
}

function TodayStatus() {
  const { today, load } = useReports();
  useRefresh(load);

  const status = today?.report ? "Today's report is submitted" : "Today's report is not submitted yet";
  return (
    <MenuRow
      label="My Report"
      icon={today?.report ? "assignment_turned_in" : "assignment"}
      note={today ? status : "Submit your daily report"}
      onPress={() => router.push("/reports")}
    />
  );
}
