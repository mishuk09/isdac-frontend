// The parts of the My Report screen
export const reportTabs = [
  { value: "today", label: "Today" },
  { value: "history", label: "History" },
  { value: "summary", label: "Monthly" },
] as const;

export type ReportTab = (typeof reportTabs)[number]["value"];
