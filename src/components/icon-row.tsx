import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon, type IconName } from "@/components/icon";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

/** One small line of information with an icon, such as a date or a place. */
export function IconRow({ icon, text }: { icon: IconName; text: string }) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      <Icon name={icon} color={theme.title} size={16} />
      <AppText variant="small" style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  // Long texts go to the next line
  text: { flexShrink: 1 },
});
