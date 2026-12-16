import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { ReportFieldRow } from "@/components/report-field-row";
import { Section } from "@/components/section";
import { SegmentedControl } from "@/components/segmented-control";
import { spacing } from "@/constants/layout";
import type { MonthReport } from "@/hooks/use-month-report";
import { useSubmit } from "@/hooks/use-submit";
import type { MonthlyQuestion, ReportForm } from "@/store/report-store";

type SaveAnswer = (key: string, answer: boolean) => Promise<void>;

type Props = {
  form: ReportForm;
  data: MonthReport;
  /** The monthly answers can only be changed during that month */
  canEdit: boolean;
  saveAnswer: SaveAnswer;
};

/** The totals of a month and the questions that are answered once a month. */
export function MonthSummary({ form, data, canEdit, saveAnswer }: Props) {
  return (
    <View style={styles.page}>
      <Section title="Monthly questions">
        {form.monthlyQuestions.map((question) => (
          <QuestionCard
            key={question.key}
            question={question}
            answer={data.answers[question.key]}
            canEdit={canEdit}
            saveAnswer={saveAnswer}
          />
        ))}
      </Section>

      <Section title="Totals">
        <Card>
          <ReportFieldRow label="Reports submitted">
            <AppText variant="heading">{countDays(data.reports.length)}</AppText>
          </ReportFieldRow>
          {form.dailyFields.map(({ key, label, note, type }) => (
            <ReportFieldRow key={key} label={label} note={note}>
              <AppText variant="heading">
                {type === "yesNo" ? countDays(data.totals[key]) : data.totals[key]}
              </AppText>
            </ReportFieldRow>
          ))}
        </Card>
      </Section>
    </View>
  );
}

function countDays(days: number) {
  return `${days} ${days === 1 ? "day" : "days"}`;
}

type QuestionProps = {
  question: MonthlyQuestion;
  answer: boolean | undefined;
  canEdit: boolean;
  saveAnswer: SaveAnswer;
};

// One yes or no question. The answer is saved as soon as it is touched.
function QuestionCard({ question, answer, canEdit, saveAnswer }: QuestionProps) {
  const { submit, isSubmitting, error } = useSubmit((value: boolean) =>
    saveAnswer(question.key, value),
  );

  return (
    <Card style={styles.question}>
      <AppText style={styles.label}>{question.label}</AppText>
      <AppText variant="small">{question.note}</AppText>
      <SegmentedControl
        options={[
          { value: true, label: "Yes" },
          { value: false, label: "No" },
        ]}
        value={answer}
        onChange={submit}
        disabled={!canEdit || isSubmitting}
      />
      <ErrorText message={error} />
    </Card>
  );
}

const styles = StyleSheet.create({
  page: { gap: spacing.lg },
  question: { gap: spacing.sm },
  label: { fontWeight: "600" },
});
