import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { spacing } from "@/constants/layout";

type Props = { label: string; note?: string; children: ReactNode };

/** One question of the report: the name on the left, the answer on the right. */
export function ReportFieldRow({ label, note, children }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <AppText style={styles.label}>{label}</AppText>
        {note && <AppText variant="small">{note}</AppText>}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm, minHeight: 48 },
  text: { flex: 1 },
  label: { fontWeight: "600" },
});
