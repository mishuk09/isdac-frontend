import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { Icon, type IconName } from "@/components/icon";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  /** Read aloud by screen readers */
  label: string;
  value: number;
  onChange: (value: number) => void;
  max: number;
  /** How much one touch on + or - changes the number */
  step: number;
  /** Set to true to allow numbers such as 1.25 */
  decimals: boolean;
};

/** Number with - and + buttons. Big numbers can also be typed. */
export function NumberStepper({ label, value, onChange, max, step, decimals }: Props) {
  const theme = useTheme();
  const [typed, setTyped] = useState("");

  // Keep text such as "1." while someone is typing. Otherwise show the real value.
  const shown = toNumber(typed) === value ? typed : String(value);

  function change(next: number) {
    onChange(Math.min(max, Math.max(0, next)));
  }

  function type(text: string) {
    const clean = text.replace(",", ".").replace(/^0+(?=\d)/, "");
    const isAllowed = decimals ? /^\d*\.?\d{0,2}$/ : /^\d*$/;
    if (!isAllowed.test(clean)) return;
    setTyped(clean);
    change(toNumber(clean));
  }

  return (
    <View style={styles.row}>
      <StepButton
        icon="remove"
        label={`Less: ${label}`}
        onPress={() => change(value - step)}
        disabled={value <= 0}
      />
      <TextInput
        accessibilityLabel={label}
        value={shown}
        onChangeText={type}
        placeholder="0"
        placeholderTextColor={theme.textMuted}
        keyboardType={decimals ? "decimal-pad" : "number-pad"}
        selectTextOnFocus
        style={[styles.input, { color: theme.text }]}
      />
      <StepButton
        icon="add"
        label={`More: ${label}`}
        onPress={() => change(value + step)}
        disabled={value >= max}
      />
    </View>
  );
}

// "" and "." count as 0
function toNumber(text: string) {
  return Number(text) || 0;
}

type StepButtonProps = { icon: IconName; label: string; onPress: () => void; disabled: boolean };

function StepButton({ icon, label, onPress, disabled }: StepButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.background, borderColor: theme.border },
        (pressed || disabled) && styles.faded,
      ]}
    >
      <Icon name={icon} color={theme.title} size={20} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    borderWidth: 1,
  },
  faded: { opacity: 0.4 },
  input: { width: 52, height: 44, padding: 0, fontSize: 17, fontWeight: "700", textAlign: "center" },
});
