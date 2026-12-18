import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { useFieldBoxStyle } from "@/components/form-field";
import { Icon } from "@/components/icon";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Props = { placeholder: string; value: string; onChange: (text: string) => void };

/** Search box with an icon and a button that clears the text. */
export function SearchInput({ placeholder, value, onChange }: Props) {
  const theme = useTheme();
  const boxStyle = useFieldBoxStyle(false);

  return (
    <View style={[boxStyle, styles.row]}>
      <Icon name="search" color={theme.textMuted} size={20} />
      <TextInput
        accessibilityLabel={placeholder}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        autoCorrect={false}
        maxLength={50}
        returnKeyType="search"
        style={[styles.input, { color: theme.text }]}
      />
      {value !== "" && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={spacing.sm + spacing.xs}
          onPress={() => onChange("")}
        >
          <Icon name="close" color={theme.textMuted} size={20} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  input: { flex: 1, minWidth: 0, minHeight: 48, fontSize: 15 },
});
