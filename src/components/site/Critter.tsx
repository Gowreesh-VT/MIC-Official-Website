import Image from "next/image";

const NAMES = ["bolt", "puff", "hex"] as const;

/** Original MIC creatures, drawn by scripts/draw-critters.py. Any index works. */
export default function Critter({ index, className = "" }: { index: number; className?: string }) {
  return (
    <Image
      src={`/critters/${NAMES[index % NAMES.length]}.svg`}
      alt=""
      width={160}
      height={160}
      unoptimized
      className={`pointer-events-none h-auto select-none ${className}`}
    />
  );
}
