import { useState } from "react";
import { StyleSheet, Switch, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { IconRow } from "@/components/icon-row";
import { NumberStepper } from "@/components/number-stepper";
import { ReportFieldRow } from "@/components/report-field-row";
import { Section } from "@/components/section";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/layout";
import { useSubmit } from "@/hooks/use-submit";
import { useTheme } from "@/hooks/use-theme";
import { useReports, type ReportField, type Today } from "@/store/report-store";
import { fromIsoDate } from "@/utils/date";
import { getStartValues, groupFields } from "@/utils/report";

type Props = { fields: ReportField[]; today: Today };

/** The form for today's report. It can be sent again until midnight in Malaysia. */
export function TodayReport({ fields, today }: Props) {
  const theme = useTheme();
  const saveToday = useReports((state) => state.saveToday);
  const [values, setValues] = useState(() => getStartValues(fields, today.report?.values));
  const [isSaved, setIsSaved] = useState(false);
  const isSubmitted = today.report !== null;

  function change(key: string, value: number | boolean) {
    setValues((old) => ({ ...old, [key]: value }));
    setIsSaved(false);
  }

  const { submit, isSubmitting, error } = useSubmit(async () => {
    await saveToday(today.date, values);
    setIsSaved(true);
  });

  return (
    <View style={styles.form}>
      <Card>
        <AppText variant="heading">{fromIsoDate(today.date)}</AppText>
        <IconRow
          icon={isSubmitted ? "check_circle" : "pending_actions"}
          text={
            isSubmitted
              ? "Submitted. You can edit it until 12:00 midnight."
              : "Not submitted yet. It closes at 12:00 midnight."
          }
        />
        {/* Members should know who reads their answers */}
        <IconRow icon="visibility" text="Your zone admin and the super admin can see this report." />
      </Card>

      {groupFields(fields).map((group) => (
        <Section key={group.title} title={group.title}>
          <Card style={styles.group}>
            {group.fields.map((field) => (
              <ReportFieldRow key={field.key} label={field.label} note={field.note}>
                {field.type === "yesNo" ? (
                  <Switch
                    accessibilityLabel={field.label}
                    value={Boolean(values[field.key])}
                    onValueChange={(value) => change(field.key, value)}
                    trackColor={{ false: theme.border, true: colors.primaryLight }}
                    thumbColor={colors.textOnPrimary}
                  />
                ) : (
                  <NumberStepper
                    label={field.label}
                    value={Number(values[field.key])}
                    onChange={(value) => change(field.key, value)}
                    max={field.max ?? 0}
                    step={field.type === "hours" ? 0.5 : 1}
                    decimals={field.type === "hours"}
                  />
                )}
              </ReportFieldRow>
            ))}
          </Card>
        </Section>
      ))}

      <ErrorText message={error} />
      {isSaved && <IconRow icon="check_circle" text="Your report is saved." />}
      <Button
        title={isSubmitting ? "Please wait..." : isSubmitted ? "Update report" : "Submit report"}
        onPress={submit}
        disabled={isSubmitting}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  group: { gap: spacing.md },
});
