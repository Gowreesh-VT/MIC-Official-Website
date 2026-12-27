"use client";

import { useState, useSyncExternalStore } from "react";
import RetroModal from "@/components/site/RetroModal";
import type { ClubEvent } from "@/sanity/lib/content";
import { formatEventDate, getStatus, todayInIndia, type EventStatus } from "./dates";

const STATUS_COLOR: Record<EventStatus, string> = {
  Upcoming: "bg-[#0B45BD]",
  Live: "bg-[#15803D]",
  Past: "bg-[#4B5563]",
};

const subscribe = () => () => {};

/** Null in the prerendered HTML: the build day must not decide what is live. */
const useToday = () => useSyncExternalStore(subscribe, todayInIndia, () => null);

function CalendarIcon() {
  return (
    <svg viewBox="0 0 12 12" width="14" height="14" shapeRendering="crispEdges" aria-hidden="true" className="shrink-0">
      <path fill="#000" d="M0 1h12v11H0z" />
      <path fill="#fff" d="M1 5h10v6H1z" />
      <path fill="#A93710" d="M1 2h10v2H1z" />
      <path fill="#000" d="M3 0h1v3H3zM8 0h1v3H8zM3 6h2v2H3zM7 6h2v2H7z" />
    </svg>
  );
}

function DateAndStatus({ event, today }: { event: ClubEvent; today: string | null }) {
  const status = today && getStatus(event, today);
  return (
    <span className="flex min-h-6 flex-wrap items-center justify-between gap-x-2 gap-y-1 font-ibm-plex-mono text-xs font-semibold text-gray-800">
      <span className="flex items-center gap-1.5 whitespace-nowrap">
        <CalendarIcon />
        {formatEventDate(event)}
      </span>
      {/* Same box before and after the status is known, so nothing shifts. */}
      <span
        className={`px-2 py-0.5 font-bold uppercase text-white ${status ? STATUS_COLOR[status] : "invisible"}`}
      >
        {status || "Past"}
      </span>
    </span>
  );
}

export default function EventGrid({ events }: { events: ClubEvent[] }) {
  const today = useToday();
  const [selected, setSelected] = useState<ClubEvent | null>(null);

  return (
    <>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {events.map((event) => (
          <li key={event._id}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(event)}
              className="group mx-auto flex h-full w-full max-w-md flex-col rounded-[10px] border-4 border-black bg-[#FFB59F] p-1 text-left transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="flex min-h-[52px] w-full items-center justify-center rounded-b-[10px] rounded-t-[4px] border-b-4 border-black bg-[#A93710] px-2 py-2 text-center font-press-start text-[11px] uppercase leading-relaxed text-white">
                {event.title}
              </span>
              <span className="mt-1 flex w-full flex-1 flex-col rounded-b-[4px] rounded-t-[10px] bg-[#FFDED6] p-2">
                <span className="flex flex-1 flex-col gap-3 rounded-[4px] border-4 border-black bg-white p-3">
                  <DateAndStatus event={event} today={today} />
                  <span className="line-clamp-4 font-ibm-plex-mono text-[13px] leading-snug text-gray-800">
                    {event.summary}
                  </span>
                  <span className="mt-auto font-press-start text-[10px] leading-normal text-[#A93710] underline-offset-4 group-hover:underline">
                    View details
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <RetroModal open={selected !== null} onClose={() => setSelected(null)} title={selected?.title ?? "Event details"}>
        {selected && (
          <div className="flex flex-col gap-4 rounded-[6px] border-4 border-black bg-white p-4 font-ibm-plex-mono text-sm leading-relaxed text-gray-800 md:p-5">
            <div className="border-b-2 border-dashed border-gray-400 pb-3">
              <DateAndStatus event={selected} today={today} />
            </div>
            <p className="border-l-4 border-[#A93710] pl-3 font-semibold">{selected.summary}</p>
            <p className="whitespace-pre-line">{selected.details}</p>
          </div>
        )}
      </RetroModal>
    </>
  );
}
