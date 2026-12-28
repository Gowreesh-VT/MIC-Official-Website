import styles from "../about.module.css";
import { GhostSprite } from "./Ghost";
import { toPath } from "./pixels";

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

function Frame({ rows, className }: { rows: string[]; className: string }) {
  return (
    <g className={className}>
      <path d={toPath(rows, "K")} fill="#000" />
      <path d={toPath(rows, "Y")} fill="#F8EB39" />
    </g>
  );
}

function PacMan() {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" className="block h-auto w-full">
      <Frame rows={OPEN} className={styles.frameA} />
      <Frame rows={CLOSED} className={styles.frameB} />
    </svg>
  );
}

/**
 * Pac-Man crosses the screen eating dots with a ghost behind him, then comes back
 * chasing it. Runs edge to edge whatever the width of its parent. Decoration only.
 */
export default function PacManLane({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`${styles.lane} ${className}`}>
      <div className={styles.dots}>
        <div className={styles.eaten}>
          <div className={styles.dotRow} />
        </div>
      </div>
      <div className={styles.out}>
        <div className={styles.actor}>
          <PacMan />
        </div>
        <div className={`${styles.actor} ${styles.behind}`}>
          <GhostSprite colour="red" chasing />
        </div>
      </div>
      <div className={styles.back}>
        <div className={`${styles.actor} -scale-x-100`}>
          <PacMan />
        </div>
        <div className={`${styles.actor} ${styles.behind}`}>
          <GhostSprite colour="scared" />
        </div>
      </div>
    </div>
  );
}
