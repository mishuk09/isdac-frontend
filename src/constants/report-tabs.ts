import type { IconName } from "@/components/icon";

// The parts of the My Report screen. The profile page links to each of them.
export const reportTabs = [
  { value: "today", label: "Today", icon: "edit_note" },
  { value: "history", label: "History", icon: "history" },
  { value: "summary", label: "Monthly", icon: "calendar_month" },
] as const satisfies { value: string; label: string; icon: IconName }[];

export type ReportTab = (typeof reportTabs)[number]["value"];
