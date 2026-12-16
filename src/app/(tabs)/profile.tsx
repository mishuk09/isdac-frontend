import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Avatar } from "@/components/avatar";
import { AvatarEditor } from "@/components/avatar-editor";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import type { IconName } from "@/components/icon";
import { IconRow } from "@/components/icon-row";
import { MenuRow } from "@/components/menu-row";
import { Screen } from "@/components/screen";
import { Section } from "@/components/section";
import { spacing } from "@/constants/layout";
import { reportTabs } from "@/constants/report-tabs";
import { useAuth } from "@/store/auth-store";
import { showComingSoon } from "@/utils/coming-soon";
import { fromIsoDate } from "@/utils/date";

const menuItems: { label: string; icon: IconName }[] = [
  { label: "My events", icon: "event" },
  { label: "My donations", icon: "volunteer_activism" },
  { label: "About ISDAC", icon: "info" },
];

const roleNames = { user: "Member", admin: "Admin", super_admin: "Super admin" };

// Profile screen. Shows login buttons to guests and account details to members.
export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <Screen safeTop>
      <View style={styles.header}>
        {user ? <AvatarEditor user={user} size={112} /> : <Avatar user={null} size={112} />}
        <AppText variant="title">{user?.username ?? "Guest"}</AppText>
        <AppText style={styles.centered}>
          {user ? roleNames[user.role] : "Log in or register to set up your profile."}
        </AppText>
      </View>

      {user ? (
        <View style={styles.buttons}>
          <Card>
            <IconRow icon="mail" text={user.email} />
            <IconRow icon="cake" text={fromIsoDate(user.dateOfBirth)} />
            <IconRow icon="location_on" text={user.zone?.name ?? "No zone"} />
          </Card>
          <Button title="Edit profile" onPress={() => router.push("/edit-profile")} />
        </View>
      ) : (
        <View style={styles.buttons}>
          <Button title="Log in" onPress={() => router.push("/login")} />
          <Button title="Register" onPress={() => router.push("/register")} variant="outline" />
        </View>
      )}

      {user && (
        <Section title="My Report">
          {reportTabs.map((tab) => (
            <MenuRow
              key={tab.value}
              label={tab.label}
              icon={tab.icon}
              onPress={() => router.push({ pathname: "/reports", params: { tab: tab.value } })}
            />
          ))}
        </Section>
      )}

      <View style={styles.buttons}>
        {menuItems.map((item) => (
          <MenuRow
            key={item.label}
            label={item.label}
            icon={item.icon}
            onPress={() => showComingSoon(item.label)}
          />
        ))}
      </View>

      {user && <Button title="Log out" onPress={logout} variant="outline" />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: "center", gap: spacing.sm, paddingTop: spacing.lg },
  centered: { textAlign: "center" },
  buttons: { gap: spacing.sm + spacing.xs },
});
