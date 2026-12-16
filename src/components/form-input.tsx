import { StyleSheet, TextInput, type TextInputProps } from "react-native";
import { FormField, useFieldBoxStyle } from "@/components/form-field";
import { useTheme } from "@/hooks/use-theme";

type Props = TextInputProps & { label: string; error?: string };

/** Text field with a label and an error message. */
export function FormInput({ label, error, ...props }: Props) {
  const theme = useTheme();
  const boxStyle = useFieldBoxStyle(Boolean(error));

  return (
    <FormField label={label} error={error}>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={theme.textMuted}
        style={[boxStyle, styles.text, { color: theme.text }]}
        {...props}
      />
    </FormField>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 15 },
});
