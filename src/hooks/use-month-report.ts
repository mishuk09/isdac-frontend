import { useData } from "@/hooks/use-data";
import { api } from "@/services/api";
import type { DailyReport } from "@/store/report-store";

export type MonthReport = {
  month: string; // YYYY-MM
  /** Submitted reports, newest first */
  reports: DailyReport[];
  /** The total of each question. For yes or no questions, the number of "yes" days. */
  totals: Record<string, number>;
  /** Answers to the monthly questions. An unanswered question is missing. */
  answers: Record<string, boolean>;
  /** Baitulmal in RM that an admin received and wrote down */
  received: number;
};

/** One month of reports. Without `memberId` it is the person's own month. */
export function useMonthReport(month: string, memberId?: string) {
  const owner = memberId ? `/admin/members/${memberId}` : "/reports";
  const { update, ...report } = useData<MonthReport>(`${owner}/months/${month}`);

  // People can only answer their own questions
  async function saveAnswer(key: string, answer: boolean) {
    const path = `/reports/months/${month}/answers`;
    const { answers } = await api<Pick<MonthReport, "answers">>(path, {
      method: "PUT",
      body: { [key]: answer },
    });
    update({ answers });
  }

  return { ...report, saveAnswer };
}
