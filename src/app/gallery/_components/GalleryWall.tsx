"use client";

import SanityImage from "@/components/site/SanityImage";
import { useState, type KeyboardEvent } from "react";
import RetroModal from "@/components/site/RetroModal";
import type { GalleryPhoto } from "@/sanity/lib/content";
import { FlappyBird, GroundPipe, Tube } from "./Decor";

/**
 * Pipes live in the gaps between frames, so they can never cover one.
 * `show` limits a set to the breakpoint that has that many columns.
 */
function GapPipes({ index, total, cols, show }: { index: number; total: number; cols: number; show: string }) {
  const lastRowStart = Math.floor((total - 1) / cols) * cols;
  const lastRow = index >= lastRowStart;
  const endOfRow = index % cols === cols - 1;
  const roomBeside = index === lastRowStart && total % cols !== 0;

  return (
    <>
      {!endOfRow && !lastRow && (
        <Tube className={`left-[calc(100%+22px)] ${index % 2 ? "bottom-1 top-8" : "bottom-5 top-2"} ${show}`} />
      )}
      {!endOfRow && lastRow && (
        <GroundPipe className={`-bottom-[100vh] left-[calc(100%+22px)] ${index % 2 ? "top-10" : "top-24"} ${show}`} />
      )}
      {roomBeside && (
        <>
          <GroundPipe className={`-bottom-[100vh] right-[calc(100%+22px)] top-20 ${show}`} />
          <FlappyBird className={`right-[calc(100%+94px)] top-16 ${show}`} />
        </>
      )}
    </>
  );
}

function Frame({ photo, onOpen }: { photo: GalleryPhoto; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group relative flex w-full flex-col overflow-hidden rounded-[8px] border-4 border-black bg-[#FFE4D6] text-center shadow-[6px_6px_0_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-1 active:translate-y-0 active:rotate-0"
    >
      <span className="block w-full border-b-4 border-black bg-[#A93710] py-2 font-press-start text-xs leading-4 text-white">
        {photo.date}
      </span>
      <span className="block w-full p-3">
        <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-[4px] border-4 border-black bg-[#FFB59F]">
          <SanityImage
            src={photo.image.src}
            alt={photo.image.alt}
            fill
            loading="eager"
            sizes="(min-width: 1024px) 350px, (min-width: 768px) 45vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            style={{ objectPosition: photo.image.focus }}
          />
        </span>
        <span className="mt-3 flex items-center justify-center font-press-start text-xs leading-5 text-black md:min-h-10">
          {photo.title}
        </span>
      </span>
    </button>
  );
}

const STEP_BUTTON =
  "min-h-11 border-4 border-black bg-white px-3 font-press-start text-xs text-black shadow-[3px_3px_0_#000] hover:bg-[#FFB59F] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

export default function GalleryWall({ photos }: { photos: GalleryPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);
  const photo = active === null ? null : photos[active];

  const step = (by: number) =>
    setActive((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <ul className="flex flex-wrap justify-center gap-x-24 gap-y-12 pt-10 md:gap-y-9 md:pt-1">
        {photos.map((p, i) => (
          <li
            key={p._id}
            className="relative w-full max-w-[400px] md:w-[calc((100%-6rem)/2)] lg:w-[calc((100%-12rem)/3)]"
          >
            {/* Phones: one column, so each frame hangs from two short pipes instead. */}
            <Tube className="-top-12 left-6 flex h-12 md:hidden" />
            <Tube className="-top-12 right-6 flex h-12 md:hidden" />
            <GapPipes index={i} total={photos.length} cols={2} show="hidden md:max-lg:flex" />
            <GapPipes index={i} total={photos.length} cols={3} show="hidden lg:flex" />
            <Frame photo={p} onOpen={() => setActive(i)} />
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="relative mx-auto -mb-10 h-44 max-w-[400px] md:hidden">
        <GroundPipe className="bottom-0 left-6 top-20" />
        <FlappyBird className="left-[calc(50%-36px)] top-14" />
        <GroundPipe className="bottom-0 right-6 top-12" />
      </div>

      {/* Wraps the whole dialog so arrow keys work wherever focus is inside it. */}
      <div onKeyDown={onKeyDown}>
        <RetroModal open={photo !== null} onClose={() => setActive(null)} title={photo?.title ?? "Event details"}>
          {photo && (
            <div className="flex flex-col gap-4">
              <div className="flex h-[min(36dvh,360px)] items-center justify-center border-4 border-black bg-black">
                <SanityImage
                  key={photo._id}
                  src={photo.image.src}
                  alt={photo.image.alt}
                  width={photo.image.width}
                  height={photo.image.height}
                  sizes="(min-width: 768px) 680px, 100vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <div aria-live="polite" className="flex flex-col gap-2 text-center">
                <p className="sr-only">{photo.title}</p>
                <p className="font-press-start text-xs leading-5 text-[#A93710]">{photo.date}</p>
                <p className="mx-auto max-w-[60ch] font-ibm-plex-mono text-sm font-medium leading-relaxed text-black md:text-base">
                  {photo.description}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pb-1 pr-1">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={STEP_BUTTON}>
                  Prev
                </button>
                <span className="font-press-start text-xs text-black">
                  {(active ?? 0) + 1}/{photos.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className={STEP_BUTTON}>
                  Next
                </button>
              </div>
            </div>
          )}
        </RetroModal>
      </div>
    </>
  );
}
