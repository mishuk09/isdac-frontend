import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props<T> = {
  options: { value: T; label: string }[];
  /** undefined means nothing is chosen yet */
  value: T | undefined;
  onChange: (value: T) => void;
  disabled?: boolean;
};

/** A row of choices where one is selected. Used for tabs and for yes or no. */
export function SegmentedControl<T extends string | boolean>(props: Props<T>) {
  const theme = useTheme();

  return (
    <View style={[styles.row, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {props.options.map(({ value, label }) => {
        const selected = value === props.value;
        return (
          <Pressable
            key={label}
            accessibilityRole="button"
            accessibilityState={{ selected, disabled: props.disabled }}
            disabled={props.disabled}
            onPress={() => props.onChange(value)}
            style={[styles.option, selected && { backgroundColor: colors.primary }]}
          >
            <AppText color={selected ? colors.textOnPrimary : theme.text} style={styles.label}>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", padding: spacing.xs, borderRadius: radius.md, borderWidth: 1 },
  option: {
    flex: 1,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md - spacing.xs,
  },
  label: { fontWeight: "600" },
});
