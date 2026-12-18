import { isRunningInExpoGo } from "expo";
import Constants from "expo-constants";
import { router } from "expo-router";
import { Platform } from "react-native";
import { api } from "@/services/api";

// Push notifications do not work in Expo Go or in a browser. They need a
// development or release build, so everything here does nothing without one.
const canUsePush = Platform.OS === "android" && !isRunningInExpoGo();

// The screens that a notification may open. The server sends one of these.
const links = ["/reports", "/reports?tab=summary"] as const;

// Loaded only when needed, because the package shows warnings in Expo Go
const loadNotifications = () => import("expo-notifications");

/** Asks for permission and tells the server how to reach this phone. Call it after login. */
export async function registerForPush() {
  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  if (!canUsePush || !projectId) return;

  try {
    const Notifications = await loadNotifications();
    // Android needs a channel before it can ask for permission.
    // The server sends to the channel with the id "default".
    await Notifications.setNotificationChannelAsync("default", {
      name: "Reminders",
      importance: Notifications.AndroidImportance.HIGH,
    });

    const { granted } = await Notifications.requestPermissionsAsync();
    if (!granted) return;

    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    await api("/users/me/push-token", { method: "PUT", body: { token } });
  } catch (error) {
    // The app works without notifications. It tries again the next time it opens.
    console.warn("Could not set up notifications:", error);
  }
}

/** Shows notifications while the app is open, and opens the right screen when one is touched. */
export async function handleNotifications() {
  if (!canUsePush) return;
  const Notifications = await loadNotifications();

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  type Response = ReturnType<typeof Notifications.getLastNotificationResponse>;
  const open = (response: Response) => {
    const url = response?.notification.request.content.data?.url;
    const link = links.find((item) => item === url);
    if (link) router.push(link);
  };

  // The notification that started the app, and then every later one
  open(Notifications.getLastNotificationResponse());
  Notifications.clearLastNotificationResponse();
  Notifications.addNotificationResponseReceivedListener(open);
}
