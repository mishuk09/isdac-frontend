import { Pressable, StyleSheet } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon, type IconName } from "@/components/icon";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  title: string;
  icon?: IconName;
  onPress: () => void;
  /** "outline" is for the less important choice */
  variant?: "filled" | "outline";
  disabled?: boolean;
  /** A low, round button for actions that are not the main one of the page */
  small?: boolean;
};

/** Button that fills the width of its parent. */
export function Button({ title, icon, onPress, variant = "filled", disabled = false, small = false }: Props) {
  const theme = useTheme();
  const isFilled = variant === "filled";
  const textColor = isFilled ? colors.textOnPrimary : theme.title;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      // The area around a small button reacts too, so it stays easy to touch
      hitSlop={small ? spacing.xs : 0}
      style={({ pressed }) => [
        styles.button,
        small && styles.small,
        { borderColor: isFilled ? colors.primary : theme.title },
        isFilled && { backgroundColor: colors.primary },
        (pressed || disabled) && styles.faded,
      ]}
    >
      {icon && <Icon name={icon} color={textColor} size={small ? 16 : 20} />}
      <AppText color={textColor} style={[styles.label, small && styles.smallLabel]}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  small: { minHeight: 36, gap: spacing.xs, borderRadius: radius.full },
  smallLabel: { fontSize: 13, lineHeight: 18 },
  faded: { opacity: 0.7 },
  label: { fontWeight: "600" },
});
