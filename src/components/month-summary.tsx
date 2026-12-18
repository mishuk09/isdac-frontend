import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Card } from "@/components/card";
import { ErrorText } from "@/components/error-text";
import { IconRow } from "@/components/icon-row";
import { MonthTotals } from "@/components/month-totals";
import { Section } from "@/components/section";
import { SegmentedControl } from "@/components/segmented-control";
import { SubmittedCard } from "@/components/submitted-card";
import { spacing } from "@/constants/layout";
import type { MonthReport } from "@/hooks/use-month-report";
import { useSubmit } from "@/hooks/use-submit";
import type { MonthlyQuestion, ReportForm } from "@/store/report-store";
import { formatRm } from "@/utils/money";

// The question that an admin answers by writing down the money. Matches BAITULMAL_QUESTION
// in server/src/constants/report-fields.ts.
const BAITULMAL_QUESTION = "gaveBaitulmal";

type SaveAnswer = (key: string, answer: boolean) => Promise<void>;

type Props = {
  form: ReportForm;
  data: MonthReport;
  /** How many days of the month have started */
  days: number;
  /** The monthly answers can only be changed during that month */
  canEdit: boolean;
  saveAnswer: SaveAnswer;
};

/** The totals of a month and the questions that are answered once a month. */
export function MonthSummary({ form, data, days, canEdit, saveAnswer }: Props) {
  return (
    <View style={styles.page}>
      <Section title="Monthly questions">
        {form.monthlyQuestions.map((question) => (
          <QuestionCard
            key={question.key}
            question={question}
            answer={data.answers[question.key]}
            canEdit={canEdit}
            received={question.key === BAITULMAL_QUESTION ? data.received : 0}
            saveAnswer={saveAnswer}
          />
        ))}
      </Section>

      <SubmittedCard
        submitted={data.reports.length}
        max={days}
        note={`${data.reports.length} of ${days} days`}
      />
      <MonthTotals fields={form.dailyFields} totals={data.totals} count={days} />
    </View>
  );
}

type QuestionProps = {
  question: MonthlyQuestion;
  answer: boolean | undefined;
  canEdit: boolean;
  /** Money in RM that an admin received. After that, the answer cannot change. */
  received: number;
  saveAnswer: SaveAnswer;
};

// One yes or no question. The answer is saved as soon as it is touched.
function QuestionCard({ question, answer, canEdit, received, saveAnswer }: QuestionProps) {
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
        disabled={!canEdit || received > 0 || isSubmitting}
      />
      {received > 0 && <IconRow icon="check_circle" text={`Received: ${formatRm(received)}`} />}
      <ErrorText message={error} />
    </Card>
  );
}

const styles = StyleSheet.create({
  page: { gap: spacing.lg },
  question: { gap: spacing.sm },
  label: { fontWeight: "600" },
});
