import { toIsoDate } from "@/utils/date";

// Each function returns an error message, or undefined when the value is fine.
// The server checks everything again in server/src/utils/validation.ts.

export function checkRequired(value: string, label: string) {
  return value.trim() ? undefined : `${label} is required`;
}

export function checkUsername(value: string) {
  return value.trim().length >= 2 ? undefined : "Use at least 2 characters";
}

export function checkEmail(value: string) {
  return /^\S+@\S+\.\S+$/.test(value.trim()) ? undefined : "Enter a valid email";
}

export function checkDateOfBirth(value: string) {
  const iso = toIsoDate(value);
  const isValid = iso && iso >= "1900-01-01" && new Date(iso) < new Date();
  return isValid ? undefined : "Enter a valid date, such as 15/08/1995";
}

// Checks the fields of components/profile-fields.tsx
export function checkProfile(form: { username: string; dateOfBirth: string; zone: string }) {
  return {
    username: checkUsername(form.username),
    dateOfBirth: checkDateOfBirth(form.dateOfBirth),
    zone: checkRequired(form.zone, "Zone"),
  };
}

export function checkNewPassword(value: string) {
  return value.length >= 8 ? undefined : "Use at least 8 characters";
}
