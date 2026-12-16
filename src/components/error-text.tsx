import { AppText } from "@/components/app-text";
import { useTheme } from "@/hooks/use-theme";

/** Error message of a form. Shows nothing when there is no error. */
export function ErrorText({ message }: { message?: string }) {
  const theme = useTheme();
  if (!message) return null;

  return (
    <AppText accessibilityRole="alert" color={theme.error}>
      {message}
    </AppText>
  );
}
