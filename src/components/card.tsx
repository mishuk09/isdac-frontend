import { StyleSheet, View, type ViewProps } from "react-native";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

/** Rounded box used for events, announcements and similar content. */
export function Card({ style, ...props }: ViewProps) {
  const theme = useTheme();

  return (
    <View
      style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, gap: spacing.xs },
});
