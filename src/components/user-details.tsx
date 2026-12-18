import { Card } from "@/components/card";
import { IconRow } from "@/components/icon-row";
import type { User } from "@/store/auth-store";
import { fromIsoDate } from "@/utils/date";

/** Email, date of birth, zone and WhatsApp number of one person. */
export function UserDetails({ user }: { user: User }) {
  return (
    <Card>
      <IconRow icon="mail" text={user.email} />
      <IconRow icon="cake" text={fromIsoDate(user.dateOfBirth)} />
      <IconRow icon="location_on" text={user.zone?.name ?? "No zone"} />
      <IconRow icon="chat" text={user.whatsapp?.number ?? "No WhatsApp number"} />
    </Card>
  );
}
