import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { IconRow } from "@/components/icon-row";
import { LoadStatus } from "@/components/load-status";
import { MenuRow } from "@/components/menu-row";
import { MonthPicker } from "@/components/month-picker";
import { MonthTotals } from "@/components/month-totals";
import { Screen } from "@/components/screen";
import { Section } from "@/components/section";
import { StatCard } from "@/components/stat-card";
import { SubmittedCard } from "@/components/submitted-card";
import { spacing } from "@/constants/layout";
import { useData } from "@/hooks/use-data";
import type { Zone } from "@/store/auth-store";
import type { ReportField } from "@/store/report-store";
import { countStartedDays } from "@/utils/date";
import { formatRm } from "@/utils/money";
import { formatPercent } from "@/utils/report";

// These types match getOverview in server/src/controllers/admin.ts
type Numbers = { members: number; submittedToday: number; reporters: number; reportCount: number };
type Admin = { id: string; username: string; zone: string };
export type Overview = Numbers & {
  /** Baitulmal in RM that admins wrote down, and how many members gave it */
  baitulmal: { received: number; paid: number };
  totals: Record<string, number>;
  admins: Admin[];
  /** The numbers of each zone. Empty when the overview is about one zone. */
  zones: (Numbers & { zone: Zone })[];
};

type Props = { zone?: string; fields: ReportField[]; today: string };

/** The numbers of one month, for one zone or for all zones together. */
export function ZoneOverview({ zone = "", fields, today }: Props) {
  const currentMonth = today.slice(0, 7);
  const [month, setMonth] = useState(currentMonth);
  const { data, hasError, reload } = useData<Overview>(`/admin/overview?month=${month}&zone=${zone}`);
  const days = countStartedDays(month, today);

  return (
    <Screen>
      <MonthPicker month={month} lastMonth={currentMonth} onChange={setMonth} />
      {data ? (
        <>
          <SubmittedCard
            submitted={data.reportCount}
            // The number of reports when every member reports every day
            max={data.members * days}
            note={`${month === currentMonth ? "This month: " : ""}${days} days · ${data.members} members`}
            group={{ reporters: data.reporters, baitulmal: data.baitulmal.received }}
          />

          <View style={styles.cards}>
            <StatCard icon="groups" label="Members" value={data.members} />
            {/* This is about today, so it does not belong to an older month */}
            {month === currentMonth && (
              <StatCard
                icon="today"
                label="Submitted today"
                value={data.submittedToday}
                unit={`of ${data.members}`}
                max={data.members}
              />
            )}
          </View>

          <MenuRow
            label="Baitul Mal"
            icon="volunteer_activism"
            note={`${data.baitulmal.paid} of ${data.members} paid`}
            stat={{ value: formatRm(data.baitulmal.received), note: "collected" }}
            onPress={() => router.push({ pathname: "/baitulmal", params: { month, zone } })}
          />

          {zone ? (
            <IconRow icon="shield_person" text={getAdminText(data.admins)} />
          ) : (
            <Section title="Zones">
              {data.zones.map((row) => (
                <MenuRow
                  key={row.zone.id}
                  label={row.zone.name}
                  icon="location_on"
                  note={getAdminText(data.admins.filter((admin) => admin.zone === row.zone.id))}
                  stat={{
                    value: formatPercent(row.reportCount, row.members * days),
                    note: `${row.members} members`,
                  }}
                  onPress={() => router.push({ pathname: "/zone/[id]", params: { id: row.zone.id } })}
                />
              ))}
            </Section>
          )}

          <MonthTotals fields={fields} totals={data.totals} count={data.reportCount} isAverage />
        </>
      ) : (
        <LoadStatus hasError={hasError} onRetry={reload} />
      )}
    </Screen>
  );
}

function getAdminText(admins: Admin[]) {
  if (admins.length === 0) return "No admin yet";
  return `Admin: ${admins.map((admin) => admin.username).join(", ")}`;
}

const styles = StyleSheet.create({
  cards: { flexDirection: "row", gap: spacing.sm + spacing.xs },
});
