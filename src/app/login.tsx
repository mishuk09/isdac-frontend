import { router } from "expo-router";
import { useState } from "react";
import { AuthForm } from "@/components/auth-form";
import { FormInput } from "@/components/form-input";
import { useSubmit } from "@/hooks/use-submit";
import { useAuth } from "@/store/auth-store";
import { checkEmail, checkRequired } from "@/utils/validation";

// Login screen: email and password
export default function Login() {
  const login = useAuth((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  const errors = {
    email: checkEmail(email),
    password: checkRequired(password, "Password"),
  };

  const { submit, isSubmitting, error } = useSubmit(async () => {
    setShowErrors(true);
    if (Object.values(errors).some(Boolean)) return;

    await login(email, password);
    router.dismissTo("/profile");
  });

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Log in to your ISDAC account."
      submitLabel="Log in"
      switchLabel="Create a new account"
      error={error}
      isSubmitting={isSubmitting}
      onSubmit={submit}
      onSwitch={() => router.replace("/register")}
    >
      <FormInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={showErrors ? errors.email : undefined}
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <FormInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        error={showErrors ? errors.password : undefined}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
      />
    </AuthForm>
  );
}
