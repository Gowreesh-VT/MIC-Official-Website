"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import EmptyState from "@/components/site/EmptyState";
import { PixelBird } from "@/components/site/Scene";
import type { Team, TeamGroup } from "@/sanity/lib/content";
import MemberCard from "./MemberCard";
import styles from "./Team.module.css";
import TenurePicker, { useTenure } from "./TenurePicker";

// The ids are the values stored in Sanity (see TEAM_GROUPS), not the names visitors see.
const TABS: { id: TeamGroup; label: string; width: string }[] = [
  { id: "board", label: "Core", width: "" },
  { id: "cabinet", label: "Board", width: "max-w-[1060px]" },
  { id: "departments", label: "Department Leads", width: "" },
];

interface TeamTabsProps extends Team {
  emptyTitle?: string;
  emptyText?: string;
}

export default function TeamTabs({ tenures, members, emptyTitle, emptyText }: TeamTabsProps) {
  const [selected, setSelected] = useState(0);
  const [tenure, setTenure] = useTenure(tenures);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const next = {
      ArrowRight: (selected + 1) % TABS.length,
      ArrowLeft: (selected + TABS.length - 1) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div className="relative mx-auto mb-8 flex w-full max-w-[343px] flex-col items-center gap-4 sm:w-fit sm:max-w-none xl:flex-row xl:gap-8">
        {tenures.length > 1 && <TenurePicker tenures={tenures} tenure={tenure} onChange={setTenure} />}
        <div
          role="tablist"
          aria-label="Team groups"
          onKeyDown={onKeyDown}
          className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5"
        >
          {TABS.map((tab, i) => {
            const active = i === selected;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active}
                aria-controls={`panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(i)}
                className={`group relative h-[52px] last:col-span-2 sm:w-[180px] sm:last:col-span-1 md:w-[215px] ${
                  active ? "" : "cursor-pointer"
                }`}
              >
                {/* Fixed black base: the face drops onto it when pressed. */}
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[6px] rounded-[8px] bg-black" />
                <span
                  className={`absolute inset-x-0 bottom-[6px] top-0 flex items-center justify-center rounded-[8px] border-4 border-black px-1 text-center font-press-start text-xs uppercase leading-tight transition-transform duration-100 ${
                    active
                      ? "translate-y-[6px] bg-[#A93710] text-white"
                      : "bg-[#FFB59F] text-black group-hover:translate-y-[2px] group-active:translate-y-[6px]"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
        <PixelBird className="hidden lg:block" style={{ left: "calc(100% + 16px)", top: 4, width: 44 }} />
      </div>

      {TABS.map((tab, i) => {
        const group = members.filter((member) => member.tenure === tenure && member.group === tab.id);
        return (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={i !== selected}
        >
          {group.length === 0 && <EmptyState title={emptyTitle} text={emptyText} />}
          {/* A new key for each tenure, so its cards are dealt again. */}
          <ul key={tenure} className={`mx-auto flex flex-wrap justify-center gap-5 md:gap-y-7 ${tab.width}`}>
            {group.map((member, n) => (
              <li key={member._id} className={`flex w-full max-w-[323px] ${styles.deal}`} style={{ "--n": Math.min(n, 12) } as CSSProperties}>
                <MemberCard {...member} eager={i === selected} />
              </li>
            ))}
          </ul>
        </div>
        );
      })}
    </>
  );
}
