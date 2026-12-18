import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Avatar } from "@/components/avatar";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { IconRow } from "@/components/icon-row";
import { spacing } from "@/constants/layout";
import type { User } from "@/store/auth-store";
import { openWhatsapp } from "@/utils/whatsapp";

// Matches toPublicContact in server/src/models/user.ts
export type Contact = Pick<User, "id" | "username" | "avatarUrl" | "zone"> & { whatsapp: string };

/** One member: photo, name, WhatsApp number, zone and a button that opens WhatsApp. */
export function ContactCard({ contact }: { contact: Contact }) {
  return (
    <Card style={styles.card}>
      <Avatar user={contact} size={48} />
      <View style={styles.details}>
        <AppText style={styles.name} numberOfLines={2}>
          {contact.username}
        </AppText>
        <IconRow icon="call" text={contact.whatsapp} />
        <IconRow icon="location_on" text={contact.zone?.name ?? "No zone"} />
      </View>
      <Button title="Call now" onPress={() => openWhatsapp(contact.whatsapp)} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + spacing.xs,
    padding: spacing.sm + spacing.xs,
  },
  details: { flex: 1 },
  name: { fontWeight: "600" },
});
