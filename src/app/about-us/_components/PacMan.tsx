import styles from "../about.module.css";

// K = black outline, Y = yellow. One character is one pixel.
const OPEN = [
  "....KKKKKK....",
  "..KKYYYYYYKK..",
  ".KYYYYYYYYYYK.",
  ".KYYYYYYYYYYK.",
  "KYYYYYYYYYKK..",
  "KYYYYYYYKK....",
  "KYYYYYKK......",
  "KYYYYYKK......",
  "KYYYYYYYKK....",
  "KYYYYYYYYYKK..",
  ".KYYYYYYYYYYK.",
  ".KYYYYYYYYYYK.",
  "..KKYYYYYYKK..",
  "....KKKKKK....",
];
const CLOSED = OPEN.map((row, y) => (y > 3 && y < 10 ? "KYYYYYYYYYYYYK" : row));

const toPath = (rows: string[], colour: string) =>
  rows
    .flatMap((row, y) =>
      [...row.matchAll(new RegExp(`${colour}+`, "g"))].map((m) => `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`),
    )
    .join("");

function Frame({ rows, className }: { rows: string[]; className: string }) {
  return (
    <g className={className}>
      <path d={toPath(rows, "K")} fill="#000" />
      <path d={toPath(rows, "Y")} fill="#F8EB39" />
    </g>
  );
}

/** Pac-Man running back and forth along the full width of its parent row. Decoration only. */
export default function PacManLane({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden pr-[42px] lg:pr-14 ${className}`}>
      <div className={styles.runner}>
        <svg viewBox="0 0 14 14" shapeRendering="crispEdges" className={`block w-[42px] max-w-none lg:w-14 ${styles.facing}`}>
          <Frame rows={OPEN} className={styles.mouthOpen} />
          <Frame rows={CLOSED} className={styles.mouthClosed} />
        </svg>
      </div>
    </div>
  );
}
