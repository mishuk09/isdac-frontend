import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "@/components/app-text";
import { FormField, useFieldBoxStyle } from "@/components/form-field";
import { Icon } from "@/components/icon";
import { SearchInput } from "@/components/search-input";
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
  /** Shows a search box above the list. Use it for long lists. */
  searchable?: boolean;
  /** Shows the note instead of the name when the list is closed, such as "+60" */
  showNote?: boolean;
  /** Leaves out the label above the field. Screen readers still read it. */
  hideLabel?: boolean;
};

/** Form field that opens a list to choose one option from. */
export function SelectInput(props: Props) {
  const { label, placeholder, options, value, onChange, error, searchable, showNote, hideLabel } =
    props;
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const boxStyle = useFieldBoxStyle(Boolean(error));
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const selected = options.find((option) => option.id === value);
  const selectedText = (showNote ? selected?.note : selected?.name) ?? placeholder;

  // Looks in both texts, so "malay" and "+60" find Malaysia
  const words = search.trim().toLowerCase();
  const found = options.filter(({ name, note }) => `${name} ${note ?? ""}`.toLowerCase().includes(words));

  function close() {
    setIsOpen(false);
    setSearch("");
  }

  function choose(id: string) {
    onChange(id);
    close();
  }

  return (
    <FormField label={hideLabel ? undefined : label} error={error}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected?.name ?? placeholder}`}
        onPress={() => setIsOpen(true)}
        style={[boxStyle, styles.row]}
      >
        <AppText
          numberOfLines={1}
          color={selected ? theme.text : theme.textMuted}
          style={styles.selected}
        >
          {selectedText}
        </AppText>
        <Icon name="expand_more" color={theme.textMuted} />
      </Pressable>

      <Modal visible={isOpen} transparent animationType="slide" onRequestClose={close}>
        <KeyboardAvoidingView behavior="padding" style={styles.page}>
          {/* Touching the dark area above the list closes it */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            style={styles.overlay}
            onPress={close}
          />
          <View style={[styles.sheet, searchable && styles.tall, { backgroundColor: theme.background }]}>
            <AppText variant="heading" style={styles.title}>
              {label}
            </AppText>
            {searchable && (
              <View style={styles.search}>
                <SearchInput placeholder="Search" value={search} onChange={setSearch} />
              </View>
            )}
            <FlatList
              data={found}
              keyboardShouldPersistTaps="handled"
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
        </KeyboardAvoidingView>
      </Modal>
    </FormField>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  // Long names end with "..." instead of pushing the arrow out
  selected: { flexShrink: 1 },
  page: { flex: 1 },
  overlay: { flex: 1, backgroundColor: colors.overlay },
  sheet: { maxHeight: "70%", borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg },
  // Keeps the same height while searching makes the list shorter
  tall: { height: "70%" },
  search: { marginHorizontal: spacing.md, marginBottom: spacing.sm },
  title: { padding: spacing.md },
  option: {
    minHeight: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
});
