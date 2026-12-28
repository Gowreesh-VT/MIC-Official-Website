import type { ClubEvent } from "@/sanity/lib/content";

export type EventStatus = "Upcoming" | "Live" | "Past";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Built by hand from the date string, so time zone and Intl version cannot change the output. */
export function formatEventDate({ startDate, endDate }: ClubEvent): string {
  const [y1, m1, d1] = startDate.split("-").map(Number);
  const [y2, m2, d2] = endDate.split("-").map(Number);
  const start = `${MONTHS[m1 - 1]} ${d1}`;
  const end = `${MONTHS[m2 - 1]} ${d2}`;
  if (startDate === endDate) return `${start}, ${y1}`;
  if (y1 !== y2) return `${start}, ${y1} – ${end}, ${y2}`;
  return m1 === m2 ? `${start}–${d2}, ${y1}` : `${start} – ${end}, ${y1}`;
}

/** Today's calendar day in Chennai as YYYY-MM-DD, wherever the visitor is. IST is UTC+5:30, no DST. */
export function todayInIndia(): string {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function getStatus({ startDate, endDate }: ClubEvent, today: string): EventStatus {
  if (today < startDate) return "Upcoming";
  return today > endDate ? "Past" : "Live";
}
