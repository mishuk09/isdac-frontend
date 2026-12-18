import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { SummaryCard } from "@/components/summary-card";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { formatRm } from "@/utils/money";
import { formatPercent } from "@/utils/report";

type Props = {
  submitted: number;
  /** The number when nobody misses a day */
  max: number;
  /** Small text under the bar */
  note: string;
  /** Only for a group: how many people sent a report, and their baitulmal in RM */
  group?: { reporters: number; baitulmal: number };
};

/** Green card with the submitted reports of a month. */
export function SubmittedCard({ submitted, max, note, group }: Props) {
  const average = {
    value: formatPercent(submitted, max),
    label: "average",
    aside: group && `${group.reporters} submitted`,
  };

  return (
    <SummaryCard
      title="Reports submitted"
      numbers={[average]}
      side={
        group ? (
          <BaitulmalBox amount={group.baitulmal} />
        ) : (
          <Icon name="assignment_turned_in" color={colors.accent} size={48} />
        )
      }
      value={submitted}
      max={max}
      note={note}
    />
  );
}

// Lighter box with the money that came in during the month
function BaitulmalBox({ amount }: { amount: number }) {
  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <Icon name="volunteer_activism" color={colors.highlight} size={18} />
        <AppText variant="small" color={colors.textLight}>
          Baitul Mal
        </AppText>
      </View>
      <AppText color={colors.textOnPrimary} style={styles.amount}>
        {formatRm(amount)}
      </AppText>
      <AppText variant="small" color={colors.textLight}>
        collected
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: spacing.sm + spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.glass,
  },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  amount: { fontSize: 18, lineHeight: 26, fontWeight: "700" },
});
