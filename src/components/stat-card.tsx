import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Card } from "@/components/card";
import { Icon, type IconName } from "@/components/icon";
import { ProgressBar } from "@/components/progress-bar";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  icon: IconName;
  label: string;
  note?: string;
  value: number;
  /** Shown instead of the value, such as "61%" */
  text?: string;
  /** Small text after the number, such as "hours" */
  unit?: string;
  /** Set this to show a bar that is full at this number */
  max?: number;
};

/** Small card with an icon, a big number and its name. Two of them fit next to each other. */
export function StatCard({ icon, label, note, value, text, unit, max }: Props) {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      <View style={styles.icon}>
        <Icon name={icon} color={colors.textOnPrimary} size={22} />
      </View>

      <View style={styles.numbers}>
        <AppText color={theme.title} style={styles.value}>
          {text ?? value}
        </AppText>
        {unit && <AppText variant="small">{unit}</AppText>}
      </View>
      {max !== undefined && (
        <ProgressBar value={value} max={max} color={theme.title} trackColor={theme.border} />
      )}

      <View>
        <AppText style={styles.label}>{label}</AppText>
        {note && <AppText variant="small">{note}</AppText>}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  // Starts at almost half the row and grows, so a card without a neighbor fills the row
  card: { flexBasis: "45%", flexGrow: 1, gap: spacing.sm },
  icon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  numbers: { flexDirection: "row", alignItems: "baseline", flexWrap: "wrap", gap: spacing.xs },
  value: { fontSize: 26, lineHeight: 34, fontWeight: "700" },
  label: { fontWeight: "600" },
});
