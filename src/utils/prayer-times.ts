import { CalculationMethod, Coordinates, PrayerTimes } from "adhan";

const KUALA_LUMPUR = new Coordinates(3.139, 101.6869);
const HOUR = 60 * 60 * 1000;
const MALAYSIA_OFFSET = 8 * HOUR; // Malaysia is always UTC+8

export type Prayer = { name: string; time: Date };

// Moves a time to Malaysia's clock. Read the result with getUTC... functions.
function toMalaysiaClock(time: Date) {
  return new Date(time.getTime() + MALAYSIA_OFFSET);
}

// The five daily prayers in Kuala Lumpur, on the Malaysian day that contains `now`
export function getPrayers(now: Date): Prayer[] {
  const local = toMalaysiaClock(now);
  const day = new Date(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());

  // Malaysia uses an 18 degree sun angle for both Fajr and Isha
  const params = CalculationMethod.Other();
  params.fajrAngle = 18;
  params.ishaAngle = 18;

  const times = new PrayerTimes(KUALA_LUMPUR, day, params);
  return [
    { name: "Fajr", time: times.fajr },
    { name: "Dhuhr", time: times.dhuhr },
    { name: "Asr", time: times.asr },
    { name: "Maghrib", time: times.maghrib },
    { name: "Isha", time: times.isha },
  ];
}

// The next prayer after `now`. After Isha, this is tomorrow's Fajr.
export function getNextPrayer(now: Date): Prayer {
  const tomorrow = new Date(now.getTime() + 24 * HOUR);
  return getPrayers(now).find((prayer) => prayer.time > now) ?? getPrayers(tomorrow)[0];
}

// Example: "7:05 PM"
export function formatTime(time: Date): string {
  const local = toMalaysiaClock(time);
  const hours = local.getUTCHours();
  const minutes = String(local.getUTCMinutes()).padStart(2, "0");
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? "AM" : "PM"}`;
}

// Example: "2h 15m"
export function formatTimeLeft(from: Date, to: Date): string {
  const minutes = Math.ceil((to.getTime() - from.getTime()) / 60000);
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}
