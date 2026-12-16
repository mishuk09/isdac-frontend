import { router } from "expo-router";
import { AuthForm } from "@/components/auth-form";
import { FormInput } from "@/components/form-input";
import { ProfileFields } from "@/components/profile-fields";
import { useForm } from "@/hooks/use-form";
import { useSubmit } from "@/hooks/use-submit";
import { useAuth } from "@/store/auth-store";
import { toIsoDate } from "@/utils/date";
import { checkEmail, checkNewPassword, checkProfile } from "@/utils/validation";

const emptyForm = {
  username: "",
  email: "",
  dateOfBirth: "", // DD/MM/YYYY
  zone: "",
  password: "",
  confirm: "",
};

const checkForm = (form: typeof emptyForm) => ({
  ...checkProfile(form),
  email: checkEmail(form.email),
  password: checkNewPassword(form.password),
  confirm: form.confirm === form.password ? undefined : "Passwords do not match",
});

// Registration screen. Everyone who registers here becomes a normal user.
export default function Register() {
  const register = useAuth((state) => state.register);
  const { values, field, validate } = useForm(emptyForm, checkForm);

  const { submit, isSubmitting, error } = useSubmit(async () => {
    const dateOfBirth = toIsoDate(values.dateOfBirth);
    if (!validate() || !dateOfBirth) return;

    const { username, email, zone, password } = values;
    await register({ username, email, dateOfBirth, zone, password });
    router.dismissTo("/profile");
  });

  return (
    <AuthForm
      title="Join ISDAC"
      subtitle="Create your account."
      submitLabel="Register"
      switchLabel="I already have an account"
      error={error}
      isSubmitting={isSubmitting}
      onSubmit={submit}
      onSwitch={() => router.replace("/login")}
    >
      <ProfileFields
        username={field("username")}
        dateOfBirth={field("dateOfBirth")}
        zone={field("zone")}
      />
      <FormInput
        label="Email"
        {...field("email")}
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <FormInput
        label="Password"
        {...field("password")}
        placeholder="At least 8 characters"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
      />
      <FormInput
        label="Confirm password"
        {...field("confirm")}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
      />
    </AuthForm>
  );
}
