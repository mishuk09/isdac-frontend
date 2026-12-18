import { FormInput } from "@/components/form-input";
import { ServerSelect } from "@/components/server-select";
import { WhatsappInput } from "@/components/whatsapp-input";
import type { FieldProps } from "@/hooks/use-form";
import { formatDateInput } from "@/utils/date";
import type { ProfileForm } from "@/utils/profile-form";

type Props = { field: (name: keyof ProfileForm) => FieldProps };

/** The personal details. Used for registration and profile editing. */
export function ProfileFields({ field }: Props) {
  const dateOfBirth = field("dateOfBirth");

  return (
    <>
      <FormInput label="Username" {...field("username")} maxLength={50} autoComplete="name" />
      <FormInput
        label="Date of birth"
        {...dateOfBirth}
        onChangeText={(text) => dateOfBirth.onChangeText(formatDateInput(text))}
        placeholder="DD/MM/YYYY"
        keyboardType="number-pad"
      />
      <ServerSelect list="zones" label="Zone" placeholder="Select your zone" field={field("zone")} />
      <WhatsappInput country={field("whatsappCountry")} number={field("whatsappNumber")} />
    </>
  );
}
