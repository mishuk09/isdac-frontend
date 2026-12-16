import { StyleSheet, Text, type TextProps } from "react-native";
import { useTheme } from "@/hooks/use-theme";

type Props = TextProps & {
  variant?: "title" | "heading" | "body" | "small";
  color?: string;
};

/** Text with the app's sizes and theme color. Use this instead of Text. */
export function AppText({ variant = "body", color, style, ...props }: Props) {
  const theme = useTheme();
  const defaultColor = variant === "small" ? theme.textMuted : theme.text;

  return <Text style={[styles[variant], { color: color ?? defaultColor }, style]} {...props} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "700" },
  heading: { fontSize: 17, fontWeight: "700" },
  body: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13, lineHeight: 18 },
});
