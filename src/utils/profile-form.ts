import type { ProfileData, User } from "@/store/auth-store";
import { fromIsoDate, toIsoDate } from "@/utils/date";
import { checkDateOfBirth, checkPhone, checkRequired, checkUsername } from "@/utils/validation";

// The form values behind components/profile-fields.tsx.
// Registration and profile editing both use them.
export const emptyProfile = {
  username: "",
  dateOfBirth: "", // DD/MM/YYYY
  zone: "",
  whatsappCountry: "MY", // Most members live in Malaysia
  whatsappNumber: "",
};

export type ProfileForm = typeof emptyProfile;

export function fromUser(user: User): ProfileForm {
  return {
    username: user.username,
    dateOfBirth: fromIsoDate(user.dateOfBirth),
    zone: user.zone?.id ?? "",
    whatsappCountry: user.whatsapp?.country ?? emptyProfile.whatsappCountry,
    whatsappNumber: user.whatsapp?.localNumber ?? "",
  };
}

export function checkProfile(form: ProfileForm) {
  return {
    username: checkUsername(form.username),
    dateOfBirth: checkDateOfBirth(form.dateOfBirth),
    zone: checkRequired(form.zone, "Zone"),
    whatsappNumber: checkPhone(form.whatsappNumber),
  };
}

// What the server expects. Returns undefined when the date does not exist.
export function toProfileData(form: ProfileForm): ProfileData | undefined {
  const dateOfBirth = toIsoDate(form.dateOfBirth);
  if (!dateOfBirth) return undefined;

  return {
    username: form.username,
    dateOfBirth,
    zone: form.zone,
    whatsapp: { country: form.whatsappCountry, number: form.whatsappNumber },
  };
}
