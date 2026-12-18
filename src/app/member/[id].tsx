import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { AdminAccess } from "@/components/admin-access";
import { AppText } from "@/components/app-text";
import { Avatar } from "@/components/avatar";
import { Button } from "@/components/button";
import { LoadStatus } from "@/components/load-status";
import { MonthView } from "@/components/month-view";
import { Screen } from "@/components/screen";
import { SegmentedControl } from "@/components/segmented-control";
import { UserDetails } from "@/components/user-details";
import { spacing } from "@/constants/layout";
import { useData } from "@/hooks/use-data";
import { useRefresh } from "@/hooks/use-refresh";
import { useAuth, type User } from "@/store/auth-store";
import { useReports } from "@/store/report-store";
import { getRoleName, isAdmin } from "@/utils/role";
import { openWhatsapp } from "@/utils/whatsapp";

// Everything about one member. Only for admins, and the server checks the zone.
export default function MemberScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = useAuth((state) => state.user);
  if (!isAdmin(user)) return <Redirect href="/" />;
  return <MemberPage id={id} canChangeRole={user?.role === "super_admin"} />;
}

function MemberPage({ id, canChangeRole }: { id: string; canChangeRole: boolean }) {
  const { data, hasError, reload, update } = useData<{ user: User }>(`/admin/members/${id}`);
  const member = data?.user;

  return (
    <Screen>
      {member ? (
        <>
          <View style={styles.header}>
            <Avatar user={member} size={96} />
            <AppText variant="title">{member.username}</AppText>
            <AppText>{getRoleName(member)}</AppText>
          </View>
          <UserDetails user={member} />
          {member.whatsapp && (
            <Button
              title="Open WhatsApp"
              onPress={() => openWhatsapp(member.whatsapp!.number)}
            />
          )}
          {canChangeRole && member.role !== "super_admin" && (
            <AdminAccess member={member} onChange={(user) => update({ user })} />
          )}
          <MemberReports id={id} />
        </>
      ) : (
        <LoadStatus hasError={hasError} onRetry={reload} />
      )}
    </Screen>
  );
}

// The member's reports, the same as in their own My Report but read only
function MemberReports({ id }: { id: string }) {
  const [tab, setTab] = useState<"history" | "summary">("summary");
  const { form, today, hasError, load } = useReports();
  useRefresh(load);

  if (!form || !today) return <LoadStatus hasError={hasError} onRetry={load} />;
  return (
    <>
      <SegmentedControl
        options={[
          { value: "summary", label: "Monthly" },
          { value: "history", label: "History" },
        ]}
        value={tab}
        onChange={setTab}
      />
      <MonthView tab={tab} form={form} today={today.date} memberId={id} />
    </>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: "center", gap: spacing.sm },
});
