import type { CSSProperties } from "react";
import Critter from "@/components/site/Critter";
import { PixelBird } from "@/components/site/Scene";
import styles from "./Projects.module.css";

function Jumper({ index, wait, className }: { index: number; wait: number; className: string }) {
  return (
    <span className={`block ${styles.jump} ${className}`} style={{ "--wait": `${wait}s` } as CSSProperties}>
      <Critter index={index} className="w-full" />
    </span>
  );
}

/** Wide screens: the creatures stand on the grass beside the shelf, behind the content. */
export function SkyDecor() {
  return (
    <div aria-hidden="true" className="hidden lg:block">
      <PixelBird className="z-10 lg:w-20" style={{ right: "13%", top: "15%" }} />
      <Jumper index={0} wait={0} className="absolute bottom-[74px] left-[4%] z-10 w-40" />
      <Jumper index={1} wait={-3.4} className="absolute bottom-[74px] right-[14%] z-10 hidden w-28 xl:block" />
      <Jumper index={2} wait={-1.7} className="absolute bottom-[74px] right-[3%] z-10 w-36" />
    </div>
  );
}

/** Small screens have no room beside the shelf, so the same creatures close the page instead. */
export function CreatureRow() {
  return (
    <div aria-hidden="true" className="mx-auto mt-8 flex max-w-[420px] items-end justify-between lg:hidden">
      <Jumper index={0} wait={0} className="w-[30%]" />
      <Jumper index={1} wait={-3.4} className="w-[27%]" />
      <Jumper index={2} wait={-1.7} className="w-[29%]" />
    </div>
  );
}
