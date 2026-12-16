import type { ReportField, ReportValues } from "@/store/report-store";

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
