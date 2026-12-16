import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Card } from "@/components/card";
import { Icon, type IconName } from "@/components/icon";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = { label: string; icon: IconName; note?: string; onPress: () => void };

/** A row that opens something: icon, text and an arrow. */
export function MenuRow({ label, icon, note, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Card style={styles.row}>
        <Icon name={icon} color={theme.title} />
        <View style={styles.text}>
          <AppText style={styles.label}>{label}</AppText>
          {note && <AppText variant="small">{note}</AppText>}
        </View>
        <Icon name="chevron_right" color={theme.textMuted} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  text: { flex: 1 },
  label: { fontWeight: "600" },
});
