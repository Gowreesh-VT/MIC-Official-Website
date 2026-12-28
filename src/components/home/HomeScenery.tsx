import type { CSSProperties } from "react";
import { Backdrop, PixelBird, PixelCloud } from "@/components/site/Scene";
import styles from "./Home.module.css";

/** `seconds` is one full crossing; `at` is how far along it the page starts (0 to 1). */
const crossing = (seconds: number, at: number) =>
  ({ animationDuration: `${seconds}s`, animationDelay: `${-seconds * at}s` }) as CSSProperties;

const CLOUDS = [
  { left: "0%", top: "14%", width: "clamp(150px, 27vw, 400px)", seconds: 150, at: 0.5 },
  { left: "68%", top: "4%", width: "clamp(140px, 24vw, 360px)", seconds: 190, at: 0.5 },
  { left: "66%", top: "36%", width: "clamp(140px, 27vw, 400px)", seconds: 130, at: 0.5 },
  { left: "20%", top: "30%", width: "clamp(110px, 17vw, 250px)", seconds: 110, at: 0.12 },
  { left: "40%", top: "8%", width: "clamp(110px, 19vw, 280px)", seconds: 170, at: 0.2 },
];

/** Everything behind the sign: clouds drift and the bird flies past. */
export default function HomeScenery() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      {CLOUDS.map(({ seconds, at, ...cloud }) => (
        <div key={cloud.left} className={styles.drift} style={crossing(seconds, at)}>
          <PixelCloud style={cloud} delay={seconds / 60} />
        </div>
      ))}
      <Backdrop />
      <div className={`${styles.drift} z-[5]`} style={crossing(26, 0.42)}>
        <PixelBird className="!w-11 md:!w-16" style={{ left: "72%", top: "21%" }} />
      </div>
    </div>
  );
}
