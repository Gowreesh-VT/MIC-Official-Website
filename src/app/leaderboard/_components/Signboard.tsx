"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { LeaderboardEntry } from "@/sanity/lib/content";
import { Trophy } from "./icons";
import Standings from "./Standings";

const BOLTS = ["left-2 top-2", "right-2 top-2", "bottom-2 left-2", "bottom-2 right-2"];
const TITLE_OUTLINE =
  "2px 0 #4D2304, -2px 0 #4D2304, 0 2px #4D2304, 0 -2px #4D2304, 2px 2px #4D2304, -2px 2px #4D2304, 2px -2px #4D2304, -2px -2px #4D2304, 3px 4px #4D2304";

const GROUPS = [
  { id: "ffcs", label: "FFCS", title: "FFCS members" },
  { id: "non-ffcs", label: "Non-FFCS", title: "Non-FFCS members" },
] as const;

interface SignboardProps {
  title: string;
  entries: LeaderboardEntry[];
  emptyTitle?: string;
  emptyText?: string;
}

export default function Signboard({ title, entries, emptyTitle, emptyText }: SignboardProps) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = GROUPS[selected];

  const onKeyDown = (e: KeyboardEvent) => {
    const last = GROUPS.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby="leaderboard-title"
      className="relative mx-auto max-w-[840px] rounded-[14px] border-4 border-black bg-[#C8590C] px-3 pb-7 pt-6 shadow-[6px_6px_0_#000] md:px-14 md:pb-10 md:pt-7"
    >
      {BOLTS.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`absolute h-3 w-3 rounded-full border-2 border-black bg-[#F8BEB3] md:m-1.5 md:h-4 md:w-4 ${position}`}
        />
      ))}

      <div className="flex items-center justify-center gap-2 md:gap-4">
        <Trophy className="w-6 shrink-0 md:w-11" />
        <h1
          id="leaderboard-title"
          className="font-press-start uppercase leading-none text-[#FFC65C]"
          style={{ fontSize: "clamp(15px, 4.4vw, 38px)", textShadow: TITLE_OUTLINE }}
        >
          {title}
        </h1>
      </div>

      <div
        role="tablist"
        aria-label="Member group"
        onKeyDown={onKeyDown}
        className="mx-auto mb-5 mt-5 grid max-w-[460px] grid-cols-2 gap-3 px-1 md:gap-5"
      >
        {GROUPS.map((g, i) => {
          const active = i === selected;
          return (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={active}
              aria-controls="leaderboard-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setSelected(i)}
              className={`min-h-[44px] rounded-lg border-[3px] border-black px-2 font-press-start text-[11px] uppercase transition-transform duration-100 md:text-sm ${
                active
                  ? "translate-y-1 bg-[#A93710] text-white"
                  : "bg-[#FFB59F] text-black shadow-[0_4px_0_#000] hover:translate-y-0.5 hover:shadow-[0_2px_0_#000]"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="leaderboard-panel"
        aria-labelledby={`tab-${group.id}`}
        className="rounded-[14px] border-4 border-black bg-[#FBE4DF] px-2 pb-3 pt-4 md:px-6 md:pb-5 md:pt-5"
      >
        <Standings
          title={group.title}
          entries={entries.filter((entry) => entry.group === group.id)}
          emptyTitle={emptyTitle}
          emptyText={emptyText}
        />
      </div>
    </section>
  );
}
