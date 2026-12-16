import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { useTheme } from "@/hooks/use-theme";
import { formatMonth, shiftMonth } from "@/utils/date";

type Props = {
  month: string; // YYYY-MM
  /** The newest month that can be opened */
  lastMonth: string;
  onChange: (month: string) => void;
};

/** Month name with arrows to go one month back or forward. */
export function MonthPicker({ month, lastMonth, onChange }: Props) {
  const theme = useTheme();
  const isLast = month >= lastMonth;

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Previous month"
        onPress={() => onChange(shiftMonth(month, -1))}
        style={styles.arrow}
      >
        <Icon name="chevron_left" color={theme.title} />
      </Pressable>
      <AppText variant="heading">{formatMonth(month)}</AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Next month"
        onPress={() => onChange(shiftMonth(month, 1))}
        disabled={isLast}
        style={[styles.arrow, isLast && styles.faded]}
      >
        <Icon name="chevron_right" color={theme.title} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  arrow: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  faded: { opacity: 0.3 },
});
