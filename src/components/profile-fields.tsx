import { Button } from "@/components/button";
import { FormInput } from "@/components/form-input";
import { SelectInput } from "@/components/select-input";
import type { FieldProps } from "@/hooks/use-form";
import { useZones } from "@/hooks/use-zones";
import { formatDateInput } from "@/utils/date";

type Props = { username: FieldProps; dateOfBirth: FieldProps; zone: FieldProps };

/** Username, date of birth and zone. Used for registration and profile editing. */
export function ProfileFields({ username, dateOfBirth, zone }: Props) {
  const { zones, hasError: zonesFailed, reload: reloadZones } = useZones();

  return (
    <>
      <FormInput label="Username" {...username} maxLength={50} autoComplete="name" />
      <FormInput
        label="Date of birth"
        {...dateOfBirth}
        onChangeText={(text) => dateOfBirth.onChangeText(formatDateInput(text))}
        placeholder="DD/MM/YYYY"
        keyboardType="number-pad"
      />
      {zonesFailed ? (
        <Button title="Could not load zones. Try again" onPress={reloadZones} variant="outline" />
      ) : (
        <SelectInput
          label="Zone"
          placeholder="Select your zone"
          options={zones}
          value={zone.value}
          onChange={zone.onChangeText}
          error={zone.error}
        />
      )}
    </>
  );
}
