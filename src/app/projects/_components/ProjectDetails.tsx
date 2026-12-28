import { useRef, type CSSProperties } from "react";
import Critter from "@/components/site/Critter";
import SanityImage from "@/components/site/SanityImage";
import type { Project } from "@/sanity/lib/content";
import PixelBall from "./PixelBall";
import styles from "./Projects.module.css";

const STATUS_COLOR: Record<Project["status"], string> = {
  Completed: "bg-[#4ade80]",
  "In Progress": "bg-[#facc15]",
  Pending: "bg-[#fb923c]",
};

const LINK =
  "inline-flex min-h-[44px] items-center border-4 border-black px-3 font-press-start text-[10px] shadow-[4px_4px_0_0_#000] transition-[transform,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none";

interface ProjectDetailsProps {
  project: Project;
  index: number;
  /** 1 after "next", -1 after "previous": the side the new project slides in from. */
  direction: number;
  position: string;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProjectDetails({ project, index, direction, position, onPrev, onNext }: ProjectDetailsProps) {
  const top = useRef<HTMLDivElement>(null);
  const toTop = () => top.current?.parentElement?.scrollTo(0, 0);

  return (
    <div ref={top}>
      <div
        key={project._id}
        style={{ "--from": direction } as CSSProperties}
        className={`${styles.slide} grid gap-4 rounded-xl border-4 border-black bg-white p-3 md:grid-cols-[1.25fr_1fr] md:gap-6 md:p-5`}
      >
        <div>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className={`-my-1 block w-20 shrink-0 ${styles.popOut}`}>
              <Critter index={index} className="w-full" />
            </span>
            <p className="font-press-start text-[10px] leading-loose text-black">
              Status:{" "}
              <span className={`inline-block whitespace-nowrap border-2 border-black px-2 ${STATUS_COLOR[project.status]}`}>
                {project.status}
              </span>
            </p>
          </div>

          <p className="mt-3 font-ibm-plex-mono text-sm leading-relaxed text-black">{project.description}</p>

          <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="border-2 border-black bg-[#FFDED6] px-2 py-1 font-ibm-plex-mono text-xs font-semibold text-black"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mb-1 mt-5 flex flex-wrap gap-3">
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className={`${LINK} bg-[#0B66AE] text-white`}>
                View code
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={`${LINK} bg-[#F5C14F] text-black`}>
                View demo
              </a>
            )}
          </div>
        </div>

        {project.screenshot ? (
          <SanityImage
            src={project.screenshot.src}
            alt={project.screenshot.alt || `Screenshot of ${project.title}`}
            width={project.screenshot.width}
            height={project.screenshot.height}
            sizes="(max-width: 767px) 90vw, 340px"
            className="h-auto w-full self-center rounded-lg border-4 border-black bg-[#EEE]"
          />
        ) : (
          <div className="flex min-h-[180px] flex-col items-center justify-center gap-4 rounded-lg border-4 border-black bg-[#BFE6FA] p-4">
            <span className="block w-28">
              <PixelBall color={project.ballColor} index={index} />
            </span>
            <p className="text-center font-press-start text-[10px] leading-normal text-black">Preview coming soon</p>
          </div>
        )}
      </div>

      {/* Sticky so switching projects never needs a scroll. */}
      <div className="sticky -bottom-3 z-20 -mx-3 -mb-3 mt-3 flex items-center justify-between gap-2 border-t-4 border-black bg-[#FFDED6] px-3 py-2 md:-bottom-4 md:-mx-4 md:-mb-4 md:mt-4 md:px-4">
        <div className="flex items-center gap-3">
          <ArrowButton label="Previous project" onClick={() => {
              onPrev();
              toTop();
            }} points="16,5 7,12 16,19" />
          <p aria-live="polite" className="whitespace-nowrap font-press-start text-[10px] text-black">
            <span className="sr-only">{project.title}, </span>
            {position}
          </p>
          <ArrowButton label="Next project" onClick={() => {
              onNext();
              toTop();
            }} points="8,5 17,12 8,19" />
        </div>
      </div>
    </div>
  );
}

function ArrowButton({ label, onClick, points }: { label: string; onClick: () => void; points: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-black bg-[#CCC] transition-transform hover:bg-[#BBB] active:scale-95"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <polygon points={points} fill="#333" />
      </svg>
    </button>
  );
}
