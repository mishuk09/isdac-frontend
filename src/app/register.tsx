import { router } from "expo-router";
import { AuthForm } from "@/components/auth-form";
import { FormInput } from "@/components/form-input";
import { ProfileFields } from "@/components/profile-fields";
import { useForm } from "@/hooks/use-form";
import { useSubmit } from "@/hooks/use-submit";
import { useAuth } from "@/store/auth-store";
import { checkProfile, emptyProfile, toProfileData } from "@/utils/profile-form";
import { checkEmail, checkNewPassword } from "@/utils/validation";

const emptyForm = {
  ...emptyProfile,
  email: "",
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
    const profile = toProfileData(values);
    if (!validate() || !profile) return;

    await register({ ...profile, email: values.email, password: values.password });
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
      <ProfileFields field={field} />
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
