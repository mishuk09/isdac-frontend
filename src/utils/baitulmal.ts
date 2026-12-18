import type { User } from "@/store/auth-store";
import { formatRm } from "@/utils/money";

// These types match server/src/controllers/baitulmal.ts

/** claimed: the member answered "yes", but no admin wrote down the money yet */
export type BaitulmalStatus = "paid" | "claimed" | "unpaid";

export type Payment = { id: string; amount: number; date: string; recordedBy: string };

export type MemberBaitulmal = {
  user: User;
  status: BaitulmalStatus;
  /** All payments of the month together, in RM */
  received: number;
  payments: Payment[];
  /** isPossible is false until the member allows notifications on a phone */
  reminder: { isPossible: boolean; sentToday: boolean; lastDate: string | null };
};

export const statusNames: Record<BaitulmalStatus, string> = {
  paid: "Paid",
  claimed: "Says paid",
  unpaid: "Not paid",
};

/** "Paid · RM 50", "Says paid" or "Not paid" */
export function formatStatus({ status, received }: Pick<MemberBaitulmal, "status" | "received">) {
  return status === "paid" ? `${statusNames.paid} · ${formatRm(received)}` : statusNames[status];
}
