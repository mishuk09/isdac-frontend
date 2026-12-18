import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useTheme } from "@/hooks/use-theme";
import { handleNotifications } from "@/services/push-notifications";
import { useAuth } from "@/store/auth-store";

// Wraps every screen and sets the shared header style
export default function RootLayout() {
  const theme = useTheme();
  const restore = useAuth((state) => state.restore);

  // Bring back the saved login when the app opens. Notifications come after it,
  // because the screens they open need a login.
  useEffect(() => {
    restore().then(handleNotifications);
  }, [restore]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.title,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: "ISDAC" }} />
        <Stack.Screen name="login" options={{ title: "Log in" }} />
        <Stack.Screen name="register" options={{ title: "Register" }} />
        <Stack.Screen name="edit-profile" options={{ title: "Edit profile" }} />
        <Stack.Screen name="reports" options={{ title: "My Report" }} />
        <Stack.Screen name="contacts" options={{ title: "Contacts" }} />
        <Stack.Screen name="zone/[id]" options={{ title: "Zone" }} />
        <Stack.Screen name="member/[id]" options={{ title: "Member" }} />
        <Stack.Screen name="baitulmal" options={{ title: "Baitul Mal" }} />
        <Stack.Screen name="baitulmal/[id]" options={{ title: "Baitul Mal" }} />
      </Stack>
    </>
  );
}
