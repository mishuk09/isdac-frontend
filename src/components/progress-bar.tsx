import { StyleSheet, View } from "react-native";
import { radius } from "@/constants/layout";

type Props = {
  value: number;
  max: number;
  /** Color of the filled part and of the empty part */
  color: string;
  trackColor: string;
};

/** Thin line that fills up from 0 to max. The number itself must be shown next to it. */
export function ProgressBar({ value, max, color, trackColor }: Props) {
  const percent = max > 0 ? Math.min(100, (value / max) * 100) : 0;

  return (
    <View style={[styles.bar, { backgroundColor: trackColor }]}>
      <View style={[styles.bar, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: 6, borderRadius: radius.full },
});
