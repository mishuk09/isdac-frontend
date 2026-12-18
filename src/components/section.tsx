import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { spacing } from "@/constants/layout";

type Props = {
  title: string;
  /** Small text under the title */
  note?: string;
  children: ReactNode;
};

/** A titled part of a page. */
export function Section({ title, note, children }: Props) {
  return (
    <View style={styles.section}>
      <View>
        <AppText variant="heading" accessibilityRole="header">
          {title}
        </AppText>
        {note && <AppText variant="small">{note}</AppText>}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm + spacing.xs },
});
