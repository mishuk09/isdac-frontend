import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useNow } from "@/hooks/use-now";
import { formatTime, formatTimeLeft, getNextPrayer, getPrayers } from "@/utils/prayer-times";

/** Green card with the next prayer and all five prayer times for today. */
export function PrayerTimeCard() {
  const now = useNow();
  const next = getNextPrayer(now);

  return (
    <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.card}>
      <View style={styles.row}>
        <View>
          <AppText color={colors.textLight}>Next prayer: {next.name}</AppText>
          <AppText color={colors.textOnPrimary} style={styles.time}>
            {formatTime(next.time)}
          </AppText>
          <AppText color={colors.highlight} style={styles.bold}>
            in {formatTimeLeft(now, next.time)}
          </AppText>
        </View>
        <Icon name="mosque" color={colors.accent} size={72} />
      </View>

      <View style={[styles.row, styles.list]}>
        {getPrayers(now).map((prayer) => {
          const color = prayer.name === next.name ? colors.highlight : colors.textOnPrimary;
          return (
            <View key={prayer.name} style={styles.item}>
              <AppText variant="small" color={color}>
                {prayer.name}
              </AppText>
              <AppText variant="small" color={color} style={styles.bold}>
                {formatTime(prayer.time)}
              </AppText>
            </View>
          );
        })}
      </View>

      <AppText variant="small" color={colors.textLight}>
        Approximate times for Kuala Lumpur
      </AppText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radius.lg, gap: spacing.md },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  list: {
    flexWrap: "wrap",
    gap: spacing.xs,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.primaryLight,
  },
  item: { alignItems: "center" },
  time: { fontSize: 34, lineHeight: 42, fontWeight: "700" },
  bold: { fontWeight: "600" },
});
