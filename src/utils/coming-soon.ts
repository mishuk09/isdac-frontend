import { Alert } from "react-native";

// Temporary message for features that are not built yet
export function showComingSoon(feature: string) {
  Alert.alert(feature, "This feature is coming soon.");
}
