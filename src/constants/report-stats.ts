import type { IconName } from "@/components/icon";

type ReportStat = {
  icon: IconName;
  unit?: string;
  /** The average is shown with the highest answer, such as "2.5 of 5 a day" */
  showMax?: boolean;
};

// The icon and unit of each question on the monthly cards. The keys come from
// server/src/constants/report-fields.ts. A question that is missing here still
// works and gets the default icon.
const reportStats: Record<string, ReportStat> = {
  tilawah: { icon: "menu_book" },
  quranStudy: { icon: "local_library" },
  hadithStudy: { icon: "history_edu" },
  literaturePages: { icon: "auto_stories", unit: "pages" },
  personalStudyHours: { icon: "school" },
  salatJamaat: { icon: "mosque", unit: "prayers", showMax: true },
  dawahContacts: { icon: "record_voice_over", unit: "contacts" },
  associateContacts: { icon: "groups", unit: "contacts" },
  orgPrograms: { icon: "event_available", unit: "programs" },
  dawahHours: { icon: "handshake" },
  digitalDawahHours: { icon: "devices" },
  familyMeeting: { icon: "family_restroom" },
  socialWork: { icon: "diversity_3" },
  selfRealization: { icon: "self_improvement" },
};

export function getReportStat(key: string): ReportStat {
  return reportStats[key] ?? { icon: "check_circle" };
}
