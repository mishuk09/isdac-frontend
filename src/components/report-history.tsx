import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Card } from "@/components/card";
import { Icon } from "@/components/icon";
import { ReportFieldRow } from "@/components/report-field-row";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";
import type { DailyReport, ReportField } from "@/store/report-store";
import { fromIsoDate } from "@/utils/date";
import { formatAnswer } from "@/utils/report";

type Props = { fields: ReportField[]; reports: DailyReport[] };

/** The submitted reports of a month. Touch a day to see its answers. */
export function ReportHistory({ fields, reports }: Props) {
  const theme = useTheme();
  const [openDate, setOpenDate] = useState<string>();

  if (reports.length === 0) return <AppText>No reports in this month.</AppText>;

  return (
    <View style={styles.list}>
      {reports.map((report) => {
        const isOpen = report.date === openDate;
        return (
          <Card key={report.date}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              onPress={() => setOpenDate(isOpen ? undefined : report.date)}
              style={styles.day}
            >
              <Icon name="check_circle" color={theme.title} />
              <AppText style={styles.date}>{fromIsoDate(report.date)}</AppText>
              <Icon name={isOpen ? "expand_less" : "expand_more"} color={theme.textMuted} />
            </Pressable>
            {isOpen &&
              fields.map((field) => (
                <ReportFieldRow key={field.key} label={field.label} note={field.note}>
                  <AppText variant="heading">{formatAnswer(report.values[field.key])}</AppText>
                </ReportFieldRow>
              ))}
          </Card>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm + spacing.xs },
  day: { flexDirection: "row", alignItems: "center", gap: spacing.md, minHeight: 32 },
  date: { flex: 1, fontWeight: "600" },
});
