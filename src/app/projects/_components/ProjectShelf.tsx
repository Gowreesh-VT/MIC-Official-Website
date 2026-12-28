"use client";

import { useState } from "react";
import RetroModal from "@/components/site/RetroModal";
import type { Project } from "@/sanity/lib/content";
import { CreatureRow } from "./Creatures";
import PixelBall from "./PixelBall";
import ProjectDetails from "./ProjectDetails";

const PLATE =
  "mt-2 flex min-h-[36px] w-full flex-1 items-center justify-center border-4 border-black px-1.5 py-1.5 text-center font-press-start text-[10px] leading-[1.5]";
const BALL = "block w-[clamp(104px,34vw,150px)] md:w-[clamp(100px,calc(30dvh-72px),190px)]";

/** The shelf always shows at least this many balls; the spare ones are greyed out as "Coming soon". */
const SHELF_SIZE = 6;

export default function ProjectShelf({ projects, intro }: { projects: Project[]; intro?: string }) {
  const emptySlots = Math.max(0, SHELF_SIZE - projects.length);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  const project = selected === null ? null : projects[selected];
  const step = (by: number) => {
    setDirection(by);
    setSelected((i) => (i === null ? i : (i + by + projects.length) % projects.length));
  };

  return (
    <>
      <p className="mb-4 text-center font-ibm-plex-mono text-sm font-semibold text-black">
        {intro}
      </p>

      <ul className="mx-auto grid max-w-[720px] grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 md:gap-x-8">
        {projects.map((p, index) => (
          <li key={p._id} className="flex">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                if (openingId !== null) return;
                setDirection(0);
                if (matchMedia("(prefers-reduced-motion: reduce)").matches) setSelected(index);
                else setOpeningId(p._id);
              }}
              className="group flex w-full flex-col items-center"
            >
              <span className={BALL}>
                <PixelBall
                  color={p.ballColor}
                  index={index}
                  opening={openingId === p._id}
                  onOpened={() => {
                    setOpeningId(null);
                    setSelected(index);
                  }}
                />
              </span>
              <span className={`${PLATE} bg-[#A93710] text-white group-hover:bg-[#8A2B0B]`}>{p.title}</span>
            </button>
          </li>
        ))}
        {Array.from({ length: emptySlots }, (_, i) => (
          <li key={`empty-${i}`} className="flex flex-col items-center">
            <span className={BALL}>
              <PixelBall index={projects.length + i} empty />
            </span>
            <span className={`${PLATE} bg-[#D9D9D9] text-[#404040]`}>Coming soon</span>
          </li>
        ))}
      </ul>

      <CreatureRow />

      <RetroModal
        open={project !== null}
        onClose={() => setSelected(null)}
        title={project?.title ?? "Project"}
        maxWidth="max-w-[860px]"
      >
        {project && (
          <ProjectDetails
            project={project}
            index={selected ?? 0}
            direction={direction}
            position={`${(selected ?? 0) + 1} / ${projects.length}`}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </RetroModal>
    </>
  );
}
