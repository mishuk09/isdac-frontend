import { Tabs } from "expo-router/js-tabs";
import { Icon } from "@/components/icon";
import { useTheme } from "@/hooks/use-theme";

// Bottom tab bar. Add a new Tabs.Screen here for each new tab.
export default function TabsLayout() {
  const theme = useTheme();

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
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <Icon name="person" color={String(color)} />,
        }}
      />
    </Tabs>
  );
}
