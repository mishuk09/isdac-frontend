import { ActivityIndicator } from "react-native";
import { Button } from "@/components/button";
import { useTheme } from "@/hooks/use-theme";

type Props = { hasError: boolean; onRetry: () => void };

/** Shown while data is loading. After an error it becomes a "try again" button. */
export function LoadStatus({ hasError, onRetry }: Props) {
  const theme = useTheme();

  return hasError ? (
    <Button title="Could not load. Try again" onPress={onRetry} variant="outline" />
  ) : (
    <ActivityIndicator color={theme.title} />
  );
}
