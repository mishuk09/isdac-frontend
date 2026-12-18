import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { GradientCard } from "@/components/gradient-card";
import { ProgressBar } from "@/components/progress-bar";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/layout";

type Props = {
  title: string;
  /** Big numbers, such as "66%" with "average" under it and a small "141 submitted" beside it */
  numbers: { value: string; label: string; aside?: string }[];
  /** Shown on the right of the numbers, such as an icon */
  side?: ReactNode;
  /** The bar is full when `value` reaches `max` */
  value: number;
  max: number;
  /** Small text under the bar */
  note: string;
};

/** Green card with the most important numbers of a page and a bar. */
export function SummaryCard({ title, numbers, side, value, max, note }: Props) {
  return (
    <GradientCard>
      <AppText color={colors.textLight}>{title}</AppText>
      <View style={styles.row}>
        {numbers.map((number) => (
          <View key={number.label} style={styles.text}>
            <View style={styles.numberRow}>
              <AppText color={colors.textOnPrimary} style={styles.number}>
                {number.value}
              </AppText>
              {number.aside && (
                <AppText variant="small" color={colors.textLight}>
                  {number.aside}
                </AppText>
              )}
            </View>
            <AppText color={colors.textLight}>{number.label}</AppText>
          </View>
        ))}
        {side}
      </View>
      <ProgressBar
        value={value}
        max={max}
        color={colors.highlight}
        trackColor={colors.primaryLight}
      />
      <AppText color={colors.textLight}>{note}</AppText>
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  // A long number, such as "RM 1,925.50", gets more room than a short one
  text: { flexGrow: 1, flexShrink: 1 },
  numberRow: { flexDirection: "row", alignItems: "baseline", flexWrap: "wrap", columnGap: spacing.sm },
  number: { fontSize: 26, lineHeight: 34, fontWeight: "700" },
});
