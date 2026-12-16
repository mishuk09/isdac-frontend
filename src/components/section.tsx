import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { spacing } from "@/constants/layout";

type Props = { title: string; children: ReactNode };

/** A titled part of a page. */
export function Section({ title, children }: Props) {
  return (
    <View style={styles.section}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm + spacing.xs },
});
