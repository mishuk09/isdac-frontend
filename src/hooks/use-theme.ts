import { useColorScheme } from "react-native";
import { themes } from "@/constants/colors";

/** Returns the light or dark theme, following the phone's setting. */
export function useTheme() {
  return useColorScheme() === "dark" ? themes.dark : themes.light;
}
