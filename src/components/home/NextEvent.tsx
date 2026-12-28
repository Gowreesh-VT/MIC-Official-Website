"use client";

import Link from "next/link";
import { formatEventDate, getStatus } from "@/lib/event-dates";
import { useToday } from "@/lib/use-today";
import type { ClubEvent } from "@/sanity/lib/content";
import styles from "./Home.module.css";

/** What is on now, else what comes next, else what happened last. `events` is latest first. */
function pick(events: ClubEvent[], today: string) {
  const live = events.find((e) => getStatus(e, today) === "Live");
  if (live) return { event: live, label: "Happening now" };
  const next = events.filter((e) => getStatus(e, today) === "Upcoming").sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
  if (next) return { event: next, label: "Next event" };
  return { event: events[0], label: "Latest event" };
}

/** Not on the page for now. To show it, add <NextEvent events={await getEvents()} /> after the Join button in app/page.tsx.
 *  A wooden signpost on the grass; on small screens, a plank under the menu. */
export default function NextEvent({ events }: { events: ClubEvent[] }) {
  const today = useToday();
  if (events.length === 0) return null;
  // Until the visitor's date is known the sign is laid out but hidden, so nothing shifts.
  const { event, label } = today ? pick(events, today) : { event: events[0], label: "Latest event" };

  return (
    <div
      className={`mt-[clamp(14px,3svh,32px)] w-[min(86vw,320px)] lg:absolute lg:bottom-[66px] lg:left-[3%] lg:mt-0 lg:w-[clamp(210px,19vw,280px)] ${
        today ? styles.post : "invisible"
      }`}
    >
      <Link
        href="/events"
        className="group relative z-10 block rounded-[6px] border-4 border-black bg-[#C8590C] px-3 py-2.5 text-center font-press-start text-white shadow-[inset_0_0_0_3px_#E07A2B] transition-transform duration-150 hover:-translate-y-1 active:translate-y-0 lg:py-3.5"
      >
        <span className="flex items-center justify-center gap-2 text-[10px] leading-normal text-[#FFE08A]">
          {label === "Happening now" && <span aria-hidden="true" className={`h-2 w-2 bg-[#5CFF7A] ${styles.live}`} />}
          {label}
        </span>
        <span className="mt-1.5 block text-[13px] uppercase leading-snug [text-shadow:2px_2px_0_#000] lg:text-[15px]">
          {event.title}
        </span>
        <span className="mt-1.5 block font-ibm-plex-mono text-xs font-semibold">
          {formatEventDate(event)}
          <span className="ml-3 text-[#FFE08A] underline underline-offset-4 group-hover:text-white">See events</span>
        </span>
      </Link>
      <span aria-hidden="true" className="hidden h-[clamp(28px,7svh,70px)] justify-between px-[16%] lg:flex">
        {[0, 1].map((i) => (
          <span key={i} className="h-full w-4 border-x-4 border-black bg-[#8A3D08]" />
        ))}
      </span>
    </div>
  );
}
