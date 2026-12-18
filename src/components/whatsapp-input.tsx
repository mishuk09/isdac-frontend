import { StyleSheet, View } from "react-native";
import { FormInput } from "@/components/form-input";
import { ServerSelect } from "@/components/server-select";
import { spacing } from "@/constants/layout";
import type { FieldProps } from "@/hooks/use-form";

type Props = { country: FieldProps; number: FieldProps };

/** WhatsApp number with a country code next to it, so numbers from any country work. */
export function WhatsappInput({ country, number }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.code}>
        <ServerSelect
          list="countries"
          label="Country code"
          placeholder="Code"
          field={country}
          searchable
          showNote
        />
      </View>
      <View style={styles.number}>
        <FormInput
          label="WhatsApp number"
          {...number}
          placeholder="Phone number"
          keyboardType="phone-pad"
          autoComplete="tel"
          maxLength={25}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: spacing.sm },
  code: { width: 116 },
  number: { flex: 1 },
});
