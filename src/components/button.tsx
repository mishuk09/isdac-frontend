import { Pressable, StyleSheet } from "react-native";
import { AppText } from "@/components/app-text";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  title: string;
  onPress: () => void;
  /** "outline" is for the less important choice */
  variant?: "filled" | "outline";
  disabled?: boolean;
};

/** Full-width button. */
export function Button({ title, onPress, variant = "filled", disabled = false }: Props) {
  const theme = useTheme();
  const isFilled = variant === "filled";

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { borderColor: isFilled ? colors.primary : theme.title },
        isFilled && { backgroundColor: colors.primary },
        (pressed || disabled) && styles.faded,
      ]}
    >
      <AppText color={isFilled ? colors.textOnPrimary : theme.title} style={styles.label}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  faded: { opacity: 0.7 },
  label: { fontWeight: "600" },
});
