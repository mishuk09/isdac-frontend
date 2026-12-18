import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";

/** Green card for the most important part of a page. Use light text colors inside it. */
export function GradientCard({ children }: { children: ReactNode }) {
  return (
    <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.card}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radius.lg, gap: spacing.md },
});
