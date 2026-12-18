import { Alert, Platform } from "react-native";

/** Asks a question before an important change. Answers true when the person agrees. */
export function confirm(title: string, message: string, action: string) {
  // The browser preview cannot show an Alert
  if (Platform.OS === "web") return Promise.resolve(window.confirm(`${title}\n${message}`));

  return new Promise<boolean>((resolve) => {
    Alert.alert(
      title,
      message,
      [
        { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
        { text: action, onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) },
    );
  });
}
