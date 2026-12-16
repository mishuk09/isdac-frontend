import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Button } from "@/components/button";
import { ErrorText } from "@/components/error-text";
import { Screen } from "@/components/screen";
import { spacing } from "@/constants/layout";

type Props = {
  title: string;
  subtitle: string;
  submitLabel: string;
  switchLabel: string;
  /** Message from the server when something went wrong */
  error?: string;
  isSubmitting: boolean;
  onSubmit: () => void;
  /** Opens the other form (login or registration) */
  onSwitch: () => void;
  children: ReactNode;
};

/** Shared layout for the login and registration screens. */
export function AuthForm(props: Props) {
  return (
    <Screen>
      <View style={styles.intro}>
        <AppText variant="title">{props.title}</AppText>
        <AppText>{props.subtitle}</AppText>
      </View>

      <View style={styles.group}>{props.children}</View>

      <ErrorText message={props.error} />

      <View style={styles.group}>
        <Button
          title={props.isSubmitting ? "Please wait..." : props.submitLabel}
          onPress={props.onSubmit}
          disabled={props.isSubmitting}
        />
        <Button title={props.switchLabel} onPress={props.onSwitch} variant="outline" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { gap: spacing.xs },
  group: { gap: spacing.md },
});
