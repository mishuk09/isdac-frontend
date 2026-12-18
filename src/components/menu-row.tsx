import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Card } from "@/components/card";
import { Icon, type IconName } from "@/components/icon";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  label: string;
  icon?: IconName;
  /** A picture instead of the icon */
  image?: ReactNode;
  note?: string;
  /** A number to show on the right, with a short text under it */
  stat?: { value: string; note: string };
  onPress: () => void;
};

/** A row that opens something: icon or picture, text and an arrow. */
export function MenuRow({ label, icon, image, note, stat, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Card style={styles.row}>
        {image}
        {icon && <Icon name={icon} color={theme.title} />}
        <View style={styles.text}>
          <AppText style={styles.label}>{label}</AppText>
          {note && <AppText variant="small">{note}</AppText>}
        </View>
        {stat && (
          <View style={styles.stat}>
            <AppText color={theme.title} style={styles.value}>
              {stat.value}
            </AppText>
            <AppText variant="small">{stat.note}</AppText>
          </View>
        )}
        <Icon name="chevron_right" color={theme.textMuted} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  text: { flex: 1 },
  label: { fontWeight: "600" },
  stat: { alignItems: "flex-end" },
  value: { fontSize: 20, fontWeight: "700" },
});
