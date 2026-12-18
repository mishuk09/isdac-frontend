import { useState } from "react";
import { Button } from "@/components/button";
import { ErrorText } from "@/components/error-text";
import { Section } from "@/components/section";
import { ServerSelect } from "@/components/server-select";
import { useSubmit } from "@/hooks/use-submit";
import { api } from "@/services/api";
import type { User } from "@/store/auth-store";
import { confirm } from "@/utils/confirm";

type Props = { member: User; onChange: (member: User) => void };

/** Lets the super admin make someone a zone admin, change the zone or remove the access. */
export function AdminAccess({ member, onChange }: Props) {
  const currentZone = member.adminZone?.id ?? "";
  const [zone, setZone] = useState(currentZone);

  // null means: a normal member again
  const { submit, isSubmitting, error } = useSubmit(async (newZone: string | null) => {
    const isAgreed = newZone
      ? await confirm(
          "Give admin access?",
          `${member.username} will see every member of this zone and all their reports.`,
          "Give access",
        )
      : await confirm(
          "Remove admin access?",
          `${member.username} will be a normal member again.`,
          "Remove",
        );
    if (!isAgreed) return;

    const path = `/admin/members/${member.id}/admin-zone`;
    const { user } = await api<{ user: User }>(path, { method: "PUT", body: { zone: newZone } });
    setZone(user.adminZone?.id ?? "");
    onChange(user);
  });

  return (
    <Section title="Admin access">
      <ServerSelect
        list="zones"
        label="Admin of zone"
        placeholder="Select a zone"
        field={{ value: zone, onChangeText: setZone, error: undefined }}
      />
      <ErrorText message={error} />
      <Button
        title={currentZone ? "Change zone" : "Make admin"}
        onPress={() => submit(zone)}
        disabled={isSubmitting || !zone || zone === currentZone}
      />
      {currentZone !== "" && (
        <Button
          title="Remove admin"
          variant="outline"
          onPress={() => submit(null)}
          disabled={isSubmitting}
        />
      )}
    </Section>
  );
}
