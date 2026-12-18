import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Avatar } from "@/components/avatar";
import { AvatarEditor } from "@/components/avatar-editor";
import { Button } from "@/components/button";
import type { IconName } from "@/components/icon";
import { MenuRow } from "@/components/menu-row";
import { MyReportCard } from "@/components/my-report-card";
import { Screen } from "@/components/screen";
import { UserDetails } from "@/components/user-details";
import { spacing } from "@/constants/layout";
import { useAuth } from "@/store/auth-store";
import { showComingSoon } from "@/utils/coming-soon";
import { getRoleName } from "@/utils/role";

const menuItems: { label: string; icon: IconName }[] = [
  { label: "My events", icon: "event" },
  { label: "My donations", icon: "volunteer_activism" },
  { label: "About ISDAC", icon: "info" },
];

// Profile screen. Shows login buttons to guests and account details to members.
export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <Screen safeTop>
      <View style={styles.header}>
        {user ? <AvatarEditor user={user} size={112} /> : <Avatar user={null} size={112} />}
        <AppText variant="title">{user?.username ?? "Guest"}</AppText>
        <AppText style={styles.centered}>
          {user ? getRoleName(user) : "Log in or register to set up your profile."}
        </AppText>
      </View>

      {user ? (
        <View style={styles.buttons}>
          <UserDetails user={user} />
          <Button title="Edit profile" onPress={() => router.push("/edit-profile")} />
        </View>
      ) : (
        <View style={styles.buttons}>
          <Button title="Log in" onPress={() => router.push("/login")} />
          <Button title="Register" onPress={() => router.push("/register")} variant="outline" />
        </View>
      )}

      {user && <MyReportCard showMonth />}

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
