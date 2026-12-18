import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Button } from "@/components/button";
import { ErrorText } from "@/components/error-text";
import { spacing } from "@/constants/layout";
import { useSubmit } from "@/hooks/use-submit";
import { api } from "@/services/api";
import type { MemberBaitulmal } from "@/utils/baitulmal";
import { confirm } from "@/utils/confirm";
import { fromIsoDate } from "@/utils/date";
import { openWhatsapp } from "@/utils/whatsapp";

type Props = {
  /** The server address of this member and month */
  path: string;
  data: MemberBaitulmal;
  onChange: (data: MemberBaitulmal) => void;
};

/** Buttons to call a member and to send a baitulmal reminder to their phone. */
export function BaitulmalContact({ path, data, onChange }: Props) {
  const { user, status, reminder } = data;
  const isPaid = status === "paid";

  const { submit, isSubmitting, error } = useSubmit(async () => {
    const message = `${user.username} will get a notification about baitulmal.`;
    if (!(await confirm("Send a reminder?", message, "Send"))) return;
    onChange(await api<MemberBaitulmal>(`${path}/reminder`, { method: "POST" }));
  });

  return (
    <View style={styles.box}>
      <View style={styles.row}>
        {/* Calls go through WhatsApp, the same as in Contacts */}
        <Button
          small
          title="Call"
          icon="call"
          onPress={() => user.whatsapp && openWhatsapp(user.whatsapp.number)}
          disabled={!user.whatsapp}
        />
        {!isPaid && (
          <Button
            small
            title="Notify"
            icon="notifications"
            variant="outline"
            onPress={submit}
            disabled={isSubmitting || !reminder.isPossible || reminder.sentToday}
          />
        )}
      </View>
      {!isPaid && <AppText variant="small">{getReminderText(reminder)}</AppText>}
      <ErrorText message={error} />
    </View>
  );
}

function getReminderText({ isPossible, sentToday, lastDate }: MemberBaitulmal["reminder"]) {
  if (sentToday) return "Reminder sent today";
  if (!isPossible) return "This member has no notifications. Call instead.";
  return lastDate ? `Last reminder: ${fromIsoDate(lastDate)}` : "No reminder sent yet";
}

const styles = StyleSheet.create({
  box: { alignItems: "center", gap: spacing.sm },
  row: { flexDirection: "row", gap: spacing.sm + spacing.xs },
});
