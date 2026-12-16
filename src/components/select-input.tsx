import { useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "@/components/app-text";
import { FormField, useFieldBoxStyle } from "@/components/form-field";
import { Icon } from "@/components/icon";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";

type Option = { id: string; name: string; note?: string };

type Props = {
  label: string;
  placeholder: string;
  options: Option[];
  /** The id of the selected option */
  value: string;
  onChange: (id: string) => void;
  error?: string;
};

/** Form field that opens a list to choose one option from. */
export function SelectInput({ label, placeholder, options, value, onChange, error }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const boxStyle = useFieldBoxStyle(Boolean(error));
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((option) => option.id === value);

  function choose(id: string) {
    onChange(id);
    setIsOpen(false);
  }

  return (
    <FormField label={label} error={error}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected?.name ?? placeholder}`}
        onPress={() => setIsOpen(true)}
        style={[boxStyle, styles.row]}
      >
        <AppText color={selected ? theme.text : theme.textMuted}>
          {selected?.name ?? placeholder}
        </AppText>
        <Icon name="expand_more" color={theme.textMuted} />
      </Pressable>

      <Modal visible={isOpen} transparent animationType="slide" onRequestClose={() => setIsOpen(false)}>
        {/* Touching the dark area above the list closes it */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          style={styles.overlay}
          onPress={() => setIsOpen(false)}
        />
        <View style={[styles.sheet, { backgroundColor: theme.background }]}>
          <AppText variant="heading" style={styles.title}>
            {label}
          </AppText>
          <FlatList
            data={options}
            keyExtractor={(option) => option.id}
            contentContainerStyle={{ paddingBottom: insets.bottom + spacing.md }}
            renderItem={({ item }) => (
              <Pressable
                accessibilityRole="button"
                onPress={() => choose(item.id)}
                style={[styles.row, styles.option, { borderBottomColor: theme.border }]}
              >
                <View>
                  <AppText>{item.name}</AppText>
                  {item.note && <AppText variant="small">{item.note}</AppText>}
                </View>
                {item.id === value && <Icon name="check" color={theme.title} />}
              </Pressable>
            )}
          />
        </View>
      </Modal>
    </FormField>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  overlay: { flex: 1, backgroundColor: colors.overlay },
  sheet: { maxHeight: "70%", borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg },
  title: { padding: spacing.md },
  option: {
    minHeight: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
});
