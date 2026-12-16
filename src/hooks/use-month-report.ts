import { useCallback, useRef, useState } from "react";
import { useRefresh } from "@/hooks/use-refresh";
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
};

/** Gets one month of reports from the server and saves the monthly answers. */
export function useMonthReport(month: string) {
  const [data, setData] = useState<MonthReport>();
  const [hasError, setHasError] = useState(false);
  // Only the newest request may change the screen, also when an older one is slower
  const latestRequest = useRef(0);

  const load = useCallback(async () => {
    const request = ++latestRequest.current;
    try {
      const answer = await api<MonthReport>(`/reports/months/${month}`);
      if (request !== latestRequest.current) return;
      setData(answer);
      setHasError(false);
    } catch {
      if (request === latestRequest.current) setHasError(true);
    }
  }, [month]);

  useRefresh(load);

  async function saveAnswer(key: string, answer: boolean) {
    const { answers } = await api<{ answers: MonthReport["answers"] }>(
      `/reports/months/${month}/answers`,
      { method: "PUT", body: { [key]: answer } },
    );
    setData((old) => (old?.month === month ? { ...old, answers } : old));
  }

  // While another month is loading, do not show the old month under the new name
  return { data: data?.month === month ? data : undefined, hasError, reload: load, saveAnswer };
}
