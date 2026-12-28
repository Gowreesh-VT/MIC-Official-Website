import Image from "next/image";
import styles from "../about.module.css";
import { toPath } from "./pixels";

const COLOURS = { blue: "#22B8F0", orange: "#FF9F1C", pink: "#FF8FC7", red: "#F0202B", scared: "#2A2FE0" } as const;

const BODY = [
  ".....BBBB.....",
  "...BBBBBBBB...",
  "..BBBBBBBBBB..",
  ".BBBBBBBBBBBB.",
  ".BBBBBBBBBBBB.",
  ".BBBBBBBBBBBB.",
  ...Array<string>(6).fill("BBBBBBBBBBBBBB"),
];
/** Two hems that swap to make the ghost float along. */
const HEMS = [
  ["BB.BBB..BBB.BB", "B...BB..BB...B"],
  ["BBBB.BBBB.BBBB", ".BB...BB...BB."],
].map((hem) => toPath([...Array<string>(12).fill(""), ...hem], "B"));
const BODY_PATH = toPath(BODY, "B");

const SCARED_FACE = toPath(
  ["", "", "", "", "", "....FF..FF....", "....FF..FF....", "", "", "..FF..FF..FF..", ".F..FF..FF..F."],
  "F",
);

interface SpriteProps {
  colour: keyof typeof COLOURS;
  /** Seconds. Different values keep the ghosts out of step. */
  delay?: number;
  /** Eyes stay right instead of glancing from side to side. */
  chasing?: boolean;
}

export function GhostSprite({ colour, delay = 0, chasing = false }: SpriteProps) {
  const fill = COLOURS[colour];
  const animationDelay = `${-delay}s`;
  return (
    <svg viewBox="-1 -1 16 16" shapeRendering="crispEdges" className="block h-auto w-full">
      <g fill={fill}>
        {HEMS.map((hem, i) => (
          <g key={hem} className={i ? styles.frameB : styles.frameA}>
            <path d={BODY_PATH + hem} stroke="#000" strokeWidth={2} />
            <path d={BODY_PATH + hem} />
          </g>
        ))}
      </g>
      {colour === "scared" ? (
        <path d={SCARED_FACE} fill="#FFE3C2" />
      ) : (
        <g className={chasing ? undefined : styles.eyes} style={{ animationDelay }}>
          <path d="M3 3h2v1h1v3h-1v1h-2v-1h-1v-3h1zM9 3h2v1h1v3h-1v1h-2v-1h-1v-3h1z" fill="#fff" />
          <path d="M4 5h2v2h-2zM10 5h2v2h-2z" fill="#1B1FA8" className={chasing ? undefined : styles.pupils} style={{ animationDelay }} />
        </g>
      )}
    </svg>
  );
}

/** Ghost hovering over a small cloud. Decoration only. */
export default function Ghost({ className = "", ...sprite }: SpriteProps & { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none w-12 shrink-0 select-none lg:w-16 ${className}`}>
      <div className="relative z-10 animate-bob" style={{ animationDelay: `${-(sprite.delay ?? 0)}s` }}>
        <GhostSprite {...sprite} />
      </div>
      <Image src="/cloud_pixel.svg" alt="" width={346} height={224} className="relative -left-[20%] -mt-2 h-auto w-[140%] max-w-none" />
    </div>
  );
}
