// Adds the slashes while someone types a date: "15081995" becomes "15/08/1995"
export function formatDateInput(text: string) {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join("/");
}

// "15/08/1995" becomes "1995-08-15". Returns undefined when the date does not exist.
export function toIsoDate(text: string) {
  const [day, month, year] = text.split("/");
  const iso = `${year}-${month}-${day}`;
  const date = new Date(`${iso}T00:00:00Z`);

  // JavaScript turns 31/02 into 03/03, so check that the date stayed the same
  const isReal = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso);
  return isReal ? iso : undefined;
}

// "1995-08-15" becomes "15/08/1995"
export function fromIsoDate(iso: string) {
  return iso.split("-").reverse().join("/");
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// "2026-12" becomes "December 2026"
export function formatMonth(month: string) {
  const [year, number] = month.split("-");
  return `${MONTHS[Number(number) - 1]} ${year}`;
}

// Moves a month forward or back: ("2026-12", 1) becomes "2027-01"
export function shiftMonth(month: string, steps: number) {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year, number - 1 + steps)).toISOString().slice(0, 7);
}

// How many days of a month have started. A past month gives all of its days.
export function countStartedDays(month: string, today: string) {
  if (today.startsWith(month)) return Number(today.slice(8));
  const [year, number] = month.split("-").map(Number);
  // Day 0 of the next month is the last day of this month
  return new Date(Date.UTC(year, number, 0)).getUTCDate();
}
