import { Tabs } from "expo-router/js-tabs";
import { Icon } from "@/components/icon";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/store/auth-store";
import { isAdmin } from "@/utils/role";

// Bottom tab bar. Add a new Tabs.Screen here for each new tab.
export default function TabsLayout() {
  const theme = useTheme();
  const showDashboard = useAuth((state) => isAdmin(state.user));

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.title,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarStyle: { backgroundColor: theme.background, borderTopColor: theme.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Icon name="home" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          // null hides the tab from members
          href: showDashboard ? undefined : null,
          headerShown: true,
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.title,
          headerShadowVisible: false,
          tabBarIcon: ({ color }) => <Icon name="dashboard" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <Icon name="person" color={String(color)} />,
        }}
      />
    </Tabs>
  );
}
