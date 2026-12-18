import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { FormInput } from "@/components/form-input";
import { Icon, type IconName } from "@/components/icon";
import { Section } from "@/components/section";
import { spacing } from "@/constants/layout";
import { useSubmit } from "@/hooks/use-submit";
import { useTheme } from "@/hooks/use-theme";
import { api } from "@/services/api";
import { formatStatus, type MemberBaitulmal, type Payment } from "@/utils/baitulmal";
import { confirm } from "@/utils/confirm";
import { fromIsoDate } from "@/utils/date";
import { formatRm, parseAmount } from "@/utils/money";

type Props = {
  /** The server address of this member and month */
  path: string;
  data: MemberBaitulmal;
  onChange: (data: MemberBaitulmal) => void;
};

type Change = { method: "POST" | "PUT" | "DELETE"; path: string; body?: { amount: number } };

/** Lets an admin write down, correct and remove the payments of one member in one month. */
export function BaitulmalPayments({ path, data, onChange }: Props) {
  const theme = useTheme();
  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState<string>();
  // The payment that is being corrected. Without it, the form adds a new one.
  const [editing, setEditing] = useState<Payment>();

  function openForm(payment?: Payment) {
    setEditing(payment);
    setAmount(payment ? String(payment.amount) : "");
    setAmountError(undefined);
  }

  // Every change answers with the new payments and status
  const { submit, isSubmitting, error } = useSubmit(async ({ path, ...options }: Change) => {
    onChange(await api<MemberBaitulmal>(path, options));
    openForm();
  });

  function save() {
    const value = parseAmount(amount);
    if (value === undefined) {
      setAmountError("Enter an amount, such as 50 or 50.50");
      return;
    }
    const body = { amount: value };
    if (editing) submit({ method: "PUT", path: `${path}/${editing.id}`, body });
    else submit({ method: "POST", path, body });
  }

  async function remove(payment: Payment) {
    const message = `${formatRm(payment.amount)} of ${data.user.username} will be deleted.`;
    if (await confirm("Remove this payment?", message, "Remove")) {
      submit({ method: "DELETE", path: `${path}/${payment.id}` });
    }
  }

  async function markNotPaid() {
    const message = `${data.user.username} answered "Yes". The answer will change to "No".`;
    if (await confirm("Mark as not paid?", message, "Not paid")) {
      submit({ method: "PUT", path: `${path}/not-paid` });
    }
  }

  return (
    <>
      <Card>
        <AppText variant="small">Baitul Mal</AppText>
        <AppText variant="title" color={theme.title}>
          {formatStatus(data)}
        </AppText>
        {data.status === "claimed" && (
          <AppText variant="small">
            The member answered "Yes", but no money is written down yet.
          </AppText>
        )}
      </Card>

      {data.payments.length > 0 && (
        <Section title="Payments">
          {data.payments.map((payment) => (
            <PaymentRow
              key={payment.id}
              payment={payment}
              disabled={isSubmitting}
              onEdit={() => openForm(payment)}
              onRemove={() => remove(payment)}
            />
          ))}
        </Section>
      )}

      <Section title={editing ? "Change payment" : "Add payment"}>
        <FormInput
          label="Amount (RM)"
          value={amount}
          onChangeText={setAmount}
          error={amountError}
          placeholder="50"
          keyboardType="decimal-pad"
          maxLength={9}
        />
        <ErrorText message={error} />
        <Button title={editing ? "Save change" : "Save as paid"} onPress={save} disabled={isSubmitting} />
        {editing && (
          <Button title="Cancel" variant="outline" onPress={() => openForm()} disabled={isSubmitting} />
        )}
        {!editing && data.status === "claimed" && (
          <Button
            title="Mark as not paid"
            variant="outline"
            onPress={markNotPaid}
            disabled={isSubmitting}
          />
        )}
      </Section>
    </>
  );
}

type RowProps = { payment: Payment; disabled: boolean; onEdit: () => void; onRemove: () => void };

function PaymentRow({ payment, disabled, onEdit, onRemove }: RowProps) {
  return (
    <Card style={styles.row}>
      <View style={styles.text}>
        <AppText style={styles.amount}>{formatRm(payment.amount)}</AppText>
        <AppText variant="small">
          {fromIsoDate(payment.date)} · {payment.recordedBy}
        </AppText>
      </View>
      <IconButton icon="edit" label="Change payment" onPress={onEdit} disabled={disabled} />
      <IconButton icon="delete" label="Remove payment" onPress={onRemove} disabled={disabled} />
    </Card>
  );
}

type IconButtonProps = { icon: IconName; label: string; onPress: () => void; disabled: boolean };

function IconButton({ icon, label, onPress, disabled }: IconButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      style={styles.button}
    >
      <Icon name={icon} color={theme.title} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  text: { flex: 1 },
  amount: { fontWeight: "600" },
  button: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
});
