"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

/** The tenure lives in the address (/leads#2024-2025), so a past team can be shared as a link. */
export function useTenure(tenures: string[]) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const setTenure = (tenure: string) => {
    window.history.replaceState(null, "", tenure === tenures[0] ? window.location.pathname : `#${tenure}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };
  return [tenures.includes(hash) ? hash : tenures[0], setTenure] as const;
}

interface TenurePickerProps {
  /** Newest first. */
  tenures: string[];
  tenure: string;
  onChange: (tenure: string) => void;
}

/** Level-select style control: arrows step a year at a time, the middle opens the full list. */
export default function TenurePicker({ tenures, tenure, onChange }: TenurePickerProps) {
  const at = tenures.indexOf(tenure);

  const arrow = (to: string | undefined, label: string, points: string) => (
    <button
      type="button"
      aria-label={label}
      // Not `disabled`: that would drop keyboard focus on reaching the last tenure.
      aria-disabled={!to}
      onClick={() => to && onChange(to)}
      className={`group relative h-[52px] w-10 shrink-0 min-[360px]:w-12 ${to ? "" : "cursor-default"}`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[6px] rounded-[8px] bg-black" />
      <span
        className={`absolute inset-x-0 bottom-[6px] top-0 flex items-center justify-center rounded-[8px] border-4 border-black transition-transform duration-100 ${
          to ? "bg-[#FFD23F] group-hover:translate-y-[2px] group-active:translate-y-[6px]" : "translate-y-[6px] bg-[#C9BDB8] fill-black/40"
        }`}
      >
        <svg viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true" className="h-4 w-4">
          <path d={points} />
        </svg>
      </span>
    </button>
  );

  return (
    <div role="group" aria-label="Tenure" className="flex w-full items-center gap-2 sm:w-auto">
      {arrow(tenures[at + 1], "Previous tenure", "M5 0h2v8H5V7H4V6H3V5H2V3h1V2h1V1h1z")}
      <div className="relative h-[52px] min-w-0 flex-1 sm:w-[216px] sm:flex-none">
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[6px] rounded-[8px] bg-black" />
        <select
          aria-label="Choose a tenure"
          value={tenure}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-x-0 top-0 h-[46px] w-full cursor-pointer appearance-none rounded-[8px] border-4 border-black bg-[#FFDED6] pl-1 pr-7 min-[360px]:pl-3 min-[360px]:pr-8 text-center font-press-start text-base text-black [text-align-last:center]"
        >
          {tenures.map((years) => (
            <option key={years} value={years}>
              {years}
            </option>
          ))}
        </select>
        <svg viewBox="0 0 8 5" shapeRendering="crispEdges" aria-hidden="true" className="pointer-events-none absolute right-3 top-[18px] h-[10px] w-4">
          <path d="M0 0h8v2H7v1H6v1H5v1H3V4H2V3H1V2H0z" />
        </svg>
      </div>
      {arrow(tenures[at - 1], "Next tenure", "M1 0h2v1h1v1h1v1h1v2H5v1H4v1H3v1H1z")}
      <p role="status" className="sr-only">
        Showing the {tenure} team
      </p>
    </div>
  );
}
