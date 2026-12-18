import { create } from "zustand";
import { api } from "@/services/api";
import { useAuth } from "@/store/auth-store";

// These types match server/src/constants/report-fields.ts and controllers/reports.ts
export type ReportField = {
  key: string;
  label: string;
  note: string;
  group: string;
  type: "count" | "hours" | "yesNo";
  max?: number;
};

export type MonthlyQuestion = { key: string; label: string; note: string };
export type ReportForm = { dailyFields: ReportField[]; monthlyQuestions: MonthlyQuestion[] };

export type ReportValues = Record<string, number | boolean>;
export type DailyReport = { date: string; values: ReportValues; updatedAt: string };
export type Today = {
  date: string;
  /** null when today's report is not submitted yet */
  report: DailyReport | null;
  /** How many reports are submitted this month */
  monthCount: number;
};

type ReportState = {
  form: ReportForm | null;
  today: Today | null;
  hasError: boolean;
  load: () => Promise<void>;
  saveToday: (date: string, values: ReportValues) => Promise<void>;
};

const emptyState = { form: null, today: null, hasError: false };

/** The report form and today's report. Home, profile and My Report all use it. */
export const useReports = create<ReportState>((set, get) => ({
  ...emptyState,

  load: async () => {
    try {
      const [form, today] = await Promise.all([
        // The questions do not change while the app is open
        get().form ?? api<ReportForm>("/reports/form"),
        api<Today>("/reports/today"),
      ]);
      set({ form, today, hasError: false });
    } catch {
      set({ hasError: true });
    }
  },

  // The server only accepts today's date in Malaysia
  saveToday: async (date, values) => {
    const today = await api<Today>(`/reports/days/${date}`, { method: "PUT", body: values });
    set({ today });
  },
}));

// Forget the report when someone logs out, so the next person never sees it
useAuth.subscribe((state, previous) => {
  if (state.user?.id !== previous.user?.id) useReports.setState(emptyState);
});
