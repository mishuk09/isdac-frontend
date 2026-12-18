import { router } from "expo-router";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { MemberFilters } from "@/components/member-filters";
import { MenuRow } from "@/components/menu-row";
import { PagedList } from "@/components/paged-list";
import { SegmentedControl } from "@/components/segmented-control";
import { useDebounced } from "@/hooks/use-debounced";
import type { User } from "@/store/auth-store";
import { getMonthStat } from "@/utils/report";

// Matches listMembers in server/src/controllers/admin.ts
type Member = User & { today: string; monthCount: number; hasToday: boolean };
type Show = "all" | "missing" | "admins";

/** The members an admin may see, with their reports of this month. Without `zone`, all zones. */
export function MemberList({ zone }: { zone?: string }) {
  const [search, setSearch] = useState("");
  const [chosenZone, setChosenZone] = useState(""); // "" means all zones
  const [show, setShow] = useState<Show>("all");
  const name = encodeURIComponent(useDebounced(search.trim()));

  return (
    <PagedList<Member>
      path={`/admin/members?search=${name}&zone=${zone ?? chosenZone}&show=${show}`}
      renderItem={(member) => <MemberRow member={member} showZone={!zone} />}
      header={
        <>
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
              { value: "missing", label: "Not today" },
              // The overview of one zone already names its admins
              ...(zone ? [] : [{ value: "admins" as const, label: "Admins" }]),
            ]}
            value={show}
            onChange={setShow}
          />
        </>
      }
    />
  );
}

function MemberRow({ member, showZone }: { member: Member; showZone: boolean }) {
  const status = member.hasToday ? "Submitted today" : "Not submitted today";
  return (
    <MenuRow
      image={<Avatar user={member} size={44} />}
      label={member.username}
      note={showZone && member.zone ? `${member.zone.name}\n${status}` : status}
      stat={getMonthStat(member.monthCount, member.today)}
      onPress={() => router.push({ pathname: "/member/[id]", params: { id: member.id } })}
    />
  );
}
