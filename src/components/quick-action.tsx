import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon, type IconName } from "@/components/icon";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = { label: string; icon: IconName; onPress: () => void };

/** Icon button with a label below it. */
export function QuickAction({ label, icon, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.action, pressed && styles.pressed]}
    >
      <View style={[styles.icon, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Icon name={icon} color={theme.title} size={28} />
      </View>
      <AppText variant="small" color={theme.text} numberOfLines={1}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  action: { flex: 1, alignItems: "center", gap: spacing.xs },
  pressed: { opacity: 0.6 },
  icon: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    borderWidth: 1,
  },
});
