import { StyleSheet, View } from "react-native";
import { Section } from "@/components/section";
import { StatCard } from "@/components/stat-card";
import { spacing } from "@/constants/layout";
import { getReportStat } from "@/constants/report-stats";
import type { ReportField } from "@/store/report-store";
import { formatPercent, getAverage, groupFields, removeBrackets } from "@/utils/report";

type Props = {
  fields: ReportField[];
  totals: Record<string, number>;
  /** The days of one person, or the submitted reports of a group */
  count: number;
  /** Show averages of the submitted reports. The totals of a group are too big to understand. */
  isAverage?: boolean;
};

/** The answers of a month, with one card for each question. For one person or for a whole zone. */
export function MonthTotals({ fields, totals, count, isAverage = false }: Props) {
  const getNumbers = isAverage ? getAverageNumbers : getTotalNumbers;

  return groupFields(fields).map((group) => (
    <Section
      key={group.title}
      title={group.title}
      note={isAverage ? "Average on reported days" : undefined}
    >
      <View style={styles.grid}>
        {group.fields.map((field) => (
          <StatCard
            key={field.key}
            icon={getReportStat(field.key).icon}
            // The unit is next to the number, so it is not needed in the name
            label={removeBrackets(field.label)}
            note={field.note}
            {...getNumbers(field, totals[field.key], count)}
          />
        ))}
      </View>
    </Section>
  ));
}

// One person: "3 of 17 days" with a bar, or a sum such as "120 pages"
function getTotalNumbers(field: ReportField, total: number, days: number) {
  if (field.type === "yesNo") return { value: total, unit: `of ${days} days`, max: days };
  return { value: total, unit: getUnit(field) };
}

// A group: "61%" with a bar, or an average such as "10.2 pages a day"
function getAverageNumbers(field: ReportField, total: number, reports: number) {
  if (field.type === "yesNo") {
    return { value: total, text: formatPercent(total, reports), max: reports };
  }
  const value = getAverage(total, reports);
  if (getReportStat(field.key).showMax) return { value, unit: `of ${field.max} a day` };
  const unit = getUnit(field) ?? "";
  // "1 hour", but "2 hours"
  return { value, unit: `${value === 1 ? unit.replace(/s$/, "") : unit} a day`.trim() };
}

function getUnit(field: ReportField) {
  return field.type === "hours" ? "hours" : getReportStat(field.key).unit;
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm + spacing.xs },
});
