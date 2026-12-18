import { Button } from "@/components/button";
import { FormField } from "@/components/form-field";
import { SelectInput } from "@/components/select-input";
import type { FieldProps } from "@/hooks/use-form";
import { useServerList } from "@/hooks/use-server-list";

type Props = {
  list: "zones" | "countries";
  label: string;
  placeholder: string;
  field: FieldProps;
  searchable?: boolean;
  showNote?: boolean;
  hideLabel?: boolean;
  /** Adds a first option with this name and an empty id. Use it for filters. */
  allLabel?: string;
};

/** Select field with options from the server. After an error it becomes a "try again" button. */
export function ServerSelect({ list, field, allLabel, ...props }: Props) {
  const { items, hasError, reload } = useServerList(list);

  if (hasError) {
    return (
      <FormField label={props.label}>
        <Button title="Try again" onPress={reload} variant="outline" />
      </FormField>
    );
  }
  return (
    <SelectInput
      {...props}
      options={allLabel ? [{ id: "", name: allLabel }, ...items] : items}
      value={field.value}
      onChange={field.onChangeText}
      error={field.error}
    />
  );
}
