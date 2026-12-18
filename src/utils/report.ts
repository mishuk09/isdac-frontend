import type { ReportField, ReportValues } from "@/store/report-store";
import { countStartedDays } from "@/utils/date";

// The starting answers of the form: the saved ones, or 0 and "no"
export function getStartValues(fields: ReportField[], saved?: ReportValues): ReportValues {
  return Object.fromEntries(
    fields.map(({ key, type }) => [key, saved?.[key] ?? (type === "yesNo" ? false : 0)]),
  );
}

// Puts the questions under their group titles, in the same order
export function groupFields(fields: ReportField[]) {
  const titles = [...new Set(fields.map((field) => field.group))];
  return titles.map((title) => ({
    title,
    fields: fields.filter((field) => field.group === title),
  }));
}

// An answer as text: "Yes", "No" or the number
export function formatAnswer(value: number | boolean | undefined) {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value ?? 0);
}

// "Personal study (hours)" becomes "Personal study"
export function removeBrackets(label: string) {
  return label.replace(/\s*\([^)]*\)$/, "");
}

// 14 of 17 becomes "82%"
export function formatPercent(value: number, max: number) {
  return `${max > 0 ? Math.round((value / max) * 100) : 0}%`;
}

// The average with one decimal: 16473 pages in 1621 reports becomes 10.2
export function getAverage(total: number, count: number) {
  return count > 0 ? Math.round((total / count) * 10) / 10 : 0;
}

// The numbers for a row: one person's reports, compared with the days of this month so far
export function getMonthStat(monthCount: number, today: string) {
  const days = countStartedDays(today.slice(0, 7), today);
  return { value: formatPercent(monthCount, days), note: `${monthCount} of ${days} days` };
}
