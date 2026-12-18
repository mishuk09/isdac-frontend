import { Redirect, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Avatar } from "@/components/avatar";
import { BaitulmalContact } from "@/components/baitulmal-contact";
import { BaitulmalPayments } from "@/components/baitulmal-payments";
import { LoadStatus } from "@/components/load-status";
import { MonthPicker } from "@/components/month-picker";
import { Screen } from "@/components/screen";
import { spacing } from "@/constants/layout";
import { useData } from "@/hooks/use-data";
import { useRefresh } from "@/hooks/use-refresh";
import { useAuth } from "@/store/auth-store";
import { useReports } from "@/store/report-store";
import type { MemberBaitulmal } from "@/utils/baitulmal";
import { isAdmin } from "@/utils/role";

// The baitulmal of one member. Only for admins, and the server checks the zone.
export default function MemberBaitulmalScreen() {
  const { id, month } = useLocalSearchParams<{ id: string; month: string }>();
  const user = useAuth((state) => state.user);
  if (!isAdmin(user) || !month) return <Redirect href="/" />;
  return <MemberBaitulmalPage id={id} startMonth={month} />;
}

function MemberBaitulmalPage({ id, startMonth }: { id: string; startMonth: string }) {
  const [month, setMonth] = useState(startMonth);
  const { today, load } = useReports();
  useRefresh(load);

  const path = `/admin/members/${id}/baitulmal/${month}`;
  const { data, hasError, reload, update } = useData<MemberBaitulmal>(path);

  return (
    <Screen>
      <MonthPicker
        month={month}
        lastMonth={today?.date.slice(0, 7) ?? startMonth}
        onChange={setMonth}
      />
      {data ? (
        <>
          <View style={styles.header}>
            <Avatar user={data.user} size={72} />
            <AppText variant="title">{data.user.username}</AppText>
            <AppText>{data.user.zone?.name ?? "No zone"}</AppText>
            <BaitulmalContact key={path} path={path} data={data} onChange={update} />
          </View>
          {/* The key empties the form when another month opens */}
          <BaitulmalPayments key={path} path={path} data={data} onChange={update} />
        </>
      ) : (
        <LoadStatus hasError={hasError} onRetry={reload} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: "center", gap: spacing.sm },
});
