import { router } from "expo-router";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { LoadStatus } from "@/components/load-status";
import { MemberFilters } from "@/components/member-filters";
import { MenuRow } from "@/components/menu-row";
import { MonthPicker } from "@/components/month-picker";
import { PagedList } from "@/components/paged-list";
import { SegmentedControl } from "@/components/segmented-control";
import { SummaryCard } from "@/components/summary-card";
import type { Overview } from "@/components/zone-overview";
import { useData } from "@/hooks/use-data";
import { useDebounced } from "@/hooks/use-debounced";
import type { User } from "@/store/auth-store";
import { statusNames, type BaitulmalStatus } from "@/utils/baitulmal";
import { formatRm } from "@/utils/money";

type Payer = User & { received: number; status: BaitulmalStatus };
type Show = "all" | BaitulmalStatus;

type Props = {
  /** Without a zone, all zones */
  zone?: string;
  /** The month that is open first */
  startMonth: string;
  currentMonth: string;
};

/** Who gave baitulmal in a month and how much came in. The same for every kind of admin. */
export function BaitulmalList({ zone, startMonth, currentMonth }: Props) {
  const [month, setMonth] = useState(startMonth);
  const [search, setSearch] = useState("");
  const [chosenZone, setChosenZone] = useState(""); // "" means all zones
  const [show, setShow] = useState<Show>("all");
  const name = encodeURIComponent(useDebounced(search.trim()));

  const filter = `month=${month}&zone=${zone ?? chosenZone}`;
  const { data, hasError, reload } = useData<Overview>(`/admin/overview?${filter}`);

  return (
    <PagedList<Payer>
      path={`/admin/baitulmal?${filter}&search=${name}&show=${show}`}
      renderItem={(member) => <PayerRow member={member} month={month} showZone={!zone} />}
      header={
        <>
          <MonthPicker month={month} lastMonth={currentMonth} onChange={setMonth} />
          {data ? (
            <SummaryCard
              title="Baitul Mal"
              numbers={[
                { value: formatRm(data.baitulmal.received), label: "collected" },
                { value: String(data.baitulmal.paid), label: "members paid" },
              ]}
              value={data.baitulmal.paid}
              max={data.members}
              note={`${data.baitulmal.paid} of ${data.members} members`}
            />
          ) : (
            <LoadStatus hasError={hasError} onRetry={reload} />
          )}
          <MemberFilters
            search={search}
            onSearch={setSearch}
            zone={chosenZone}
            onZone={setChosenZone}
            hideZone={zone !== undefined}
          />
          <SegmentedControl<Show>
            options={[
              { value: "all", label: "All" },
              { value: "paid", label: statusNames.paid },
              { value: "claimed", label: statusNames.claimed },
              { value: "unpaid", label: statusNames.unpaid },
            ]}
            value={show}
            onChange={setShow}
          />
        </>
      }
    />
  );
}

function PayerRow({ member, month, showZone }: { member: Payer; month: string; showZone: boolean }) {
  const isPaid = member.status === "paid";
  // The amount stands on the right, so paid members are easy to find
  const notes = [showZone && member.zone?.name, !isPaid && statusNames[member.status]];

  return (
    <MenuRow
      image={<Avatar user={member} size={44} />}
      label={member.username}
      note={notes.filter(Boolean).join("\n") || undefined}
      stat={isPaid ? { value: formatRm(member.received), note: statusNames.paid } : undefined}
      onPress={() => router.push({ pathname: "/baitulmal/[id]", params: { id: member.id, month } })}
    />
  );
}
