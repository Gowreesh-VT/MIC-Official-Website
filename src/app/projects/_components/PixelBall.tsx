import type { CSSProperties } from "react";
import styles from "./Projects.module.css";

/** Lid tones: light, base, dark. The keys are the "Ball colour" choices in Sanity. */
const PALETTES: Record<string, [string, string, string]> = {
  red: ["#FF7B6B", "#E8352E", "#A3151C"],
  yellow: ["#FFE27A", "#FFB81C", "#C97A06"],
  blue: ["#7CC4FF", "#2A84E8", "#1650A3"],
  green: ["#A5E887", "#46B53C", "#217426"],
  purple: ["#D0A6FF", "#8F4FE0", "#5A2A9C"],
  pink: ["#FFC2DF", "#F56BA8", "#B53A74"],
};
const GREY: [string, string, string] = ["#D4D8DB", "#A3A9AE", "#71777C"];
const COLORS = Object.keys(PALETTES);

const SIZE = 24;
const INK = "#15121C";

/** One path per colour, so the ball is sharp at any size and weighs next to nothing. */
function draw(rows: [from: number, to: number], tone: (x: number, y: number) => string | null) {
  const runs = new Map<string, string>();
  for (let y = rows[0]; y < rows[1]; y++) {
    for (let x = 0; x < SIZE; ) {
      const colour = tone(x, y);
      const start = x;
      while (x < SIZE && tone(x, y) === colour) x++;
      if (colour) runs.set(colour, `${runs.get(colour) ?? ""}M${start} ${y}h${x - start}v1h${start - x}z`);
    }
  }
  return [...runs].map(([fill, d]) => <path key={fill} fill={fill} d={d} />);
}

const inside = (x: number, y: number) => (x - 11.5) ** 2 + (y - 11.5) ** 2 <= 11.7 ** 2;
const edge = (x: number, y: number) =>
  !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
const light = (x: number, y: number) => (x - 11.5) * 0.6 + (y - 11.5) * 0.8;

const LID = draw([0, 12], (x, y) => {
  if (!inside(x, y)) return null;
  if (edge(x, y) || y === 11) return INK;
  if ((y === 4 && x >= 6 && x <= 8) || ((y === 5 || y === 6) && x >= 5 && x <= 6)) return "#FFFFFF";
  const l = light(x, y);
  return l < -5.5 ? "var(--ball-light)" : l > 0.8 ? "var(--ball-dark)" : "var(--ball)";
});

const BASE = draw([12, SIZE], (x, y) => {
  if (!inside(x, y)) return null;
  if (edge(x, y) || y === 12) return INK;
  return light(x, y) > 6.6 ? "#A9AFBD" : light(x, y) > 3.4 ? "#D9DDE6" : "#FFFFFF";
});

const BUTTON = draw([8, 16], (x, y) => {
  const r = (x - 11.5) ** 2 + (y - 11.5) ** 2;
  return r > 14 ? null : r > 7 ? INK : r > 3 ? "#FFFFFF" : "#CBD1DC";
});

const PODIUM = draw([0, 7], (x, y) => {
  const inset = y === 0 || y === 6 ? 1 : 0;
  if (x < inset || x >= SIZE - inset) return null;
  if (y === 0 || y === 6 || x === inset || x === SIZE - 1 - inset || y === 3) return INK;
  if (y < 3) return x < 5 ? "#FFFFFF" : x > 18 ? "#C3C9D4" : "#EEF1F6";
  return x < 5 ? "#C3C9D4" : x > 18 ? "#7D8593" : "#9FA7B5";
});

const SPARKS = Array.from({ length: 8 }, (_, i) => i * 45);

interface PixelBallProps {
  color?: string | null;
  /** Picks a colour when none is set, and staggers the animations. */
  index: number;
  empty?: boolean;
  /** Shakes, pops the lid, then calls onOpened. */
  opening?: boolean;
  onOpened?: () => void;
}

export default function PixelBall({ color, index, empty = false, opening = false, onOpened }: PixelBallProps) {
  const [lightTone, base, dark] = empty ? GREY : (PALETTES[color ?? ""] ?? PALETTES[COLORS[index % COLORS.length]]);

  return (
    <span
      className={`relative block w-full ${opening ? styles.opening : ""}`}
      style={{ "--ball": base, "--ball-light": lightTone, "--ball-dark": dark, "--i": index } as CSSProperties}
    >
      <span className={`relative z-10 mx-auto block w-[80%] ${styles.drop}`}>
        <span className={`block ${empty ? "" : styles.hop}`}>
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            shapeRendering="crispEdges"
            aria-hidden="true"
            className={`block h-auto w-full overflow-visible ${empty ? "" : styles.ball}`}
          >
            {opening && <ellipse cx="12" cy="12" rx="10" ry="4" fill="#FFF6C9" className={styles.glow} />}
            {BASE}
            <g className={styles.lid}>{LID}</g>
            {BUTTON}
            {opening && (
              <g className={styles.sparks} onAnimationEnd={(e) => e.target === e.currentTarget && onOpened?.()}>
                {SPARKS.map((angle, i) => (
                  <g key={angle} transform={`rotate(${angle} 12 9)`}>
                    <rect x="11" y="3" width="2" height="2" fill={i % 2 ? "#FFFFFF" : "#FFD83D"} className={styles.spark} />
                  </g>
                ))}
              </g>
            )}
          </svg>
        </span>
      </span>
      <svg viewBox={`0 0 ${SIZE} 7`} shapeRendering="crispEdges" aria-hidden="true" className="-mt-[5%] block h-auto w-full">
        {PODIUM}
      </svg>
    </span>
  );
}
