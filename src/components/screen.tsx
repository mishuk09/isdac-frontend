import type { ReactNode } from "react";
import { KeyboardAvoidingView, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  children: ReactNode;
  /** Set to true when the screen has no header, to stay clear of the status bar */
  safeTop?: boolean;
};

/** Scrollable page with the theme background. Every screen starts with this. */
export function Screen({ children, safeTop = false }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.page, { backgroundColor: theme.background }]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          { paddingTop: spacing.md + (safeTop ? insets.top : 0) },
        ]}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { paddingHorizontal: spacing.md, paddingBottom: spacing.lg * 2, gap: spacing.lg },
});
