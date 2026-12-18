import type { Href } from "expo-router";
import type { IconName } from "@/components/icon";

// SAMPLE DATA: events and announcements below are examples only.
// They will come from the server later.

export type EventItem = {
  id: string;
  title: string;
  date: string;
  place: string;
};

export type Announcement = {
  id: string;
  title: string;
  message: string;
};

export const sampleEvents: EventItem[] = [
  { id: "1", title: "Weekly Quran Class", date: "Every Friday, 8:30 PM", place: "Sample venue" },
  { id: "2", title: "Family Dawah Day", date: "Date to be announced", place: "Sample venue" },
  { id: "3", title: "Youth Study Circle", date: "Every Sunday, 10:00 AM", place: "Online" },
];

export const sampleAnnouncements: Announcement[] = [
  { id: "1", title: "Welcome to the ISDAC app", message: "News from ISDAC will appear here." },
  { id: "2", title: "Volunteers needed", message: "Sample notice: join our team for the next event." },
];

// Buttons in the quick actions row. A button without a screen shows "coming soon".
export const quickActions: { label: string; icon: IconName; href?: Href }[] = [
  { label: "Events", icon: "event" },
  { label: "Donate", icon: "volunteer_activism" },
  { label: "Volunteer", icon: "groups" },
  { label: "Contact", icon: "call", href: "/contacts" },
];

// Part of Surah An-Nahl, verse 125
export const featuredVerse = {
  arabic: "ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلْحِكْمَةِ وَٱلْمَوْعِظَةِ ٱلْحَسَنَةِ",
  translation: "Invite to the way of your Lord with wisdom and good instruction.",
  reference: "Surah An-Nahl 16:125",
};
