import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = { label?: string; error?: string; children: ReactNode };

/** Label above and error message below. Shared by every kind of form field. */
export function FormField({ label, error, children }: Props) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      {label && <AppText style={styles.label}>{label}</AppText>}
      {children}
      {error && (
        <AppText variant="small" color={theme.error}>
          {error}
        </AppText>
      )}
    </View>
  );
}

/** The box style that text fields and select fields share. */
export function useFieldBoxStyle(hasError: boolean) {
  const theme = useTheme();

  return [
    styles.box,
    { backgroundColor: theme.surface, borderColor: hasError ? theme.error : theme.border },
  ];
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  label: { fontWeight: "600" },
  box: {
    minHeight: 50,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
});
