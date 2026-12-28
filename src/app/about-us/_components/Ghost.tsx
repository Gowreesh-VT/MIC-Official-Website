import Image from "next/image";
import styles from "../about.module.css";
import { GHOSTS } from "../data";

interface GhostProps {
  colour: keyof typeof GHOSTS;
  /** Seconds. Different values keep the ghosts out of step. */
  delay?: number;
  className?: string;
}

/** Ghost hovering over a small cloud. Decoration only. */
export default function Ghost({ colour, delay = 0, className = "" }: GhostProps) {
  const animationDelay = `${-delay}s`;
  return (
    <div aria-hidden="true" className={`pointer-events-none w-[42px] shrink-0 select-none lg:w-14 ${className}`}>
      <div className="relative z-10 animate-bob" style={{ animationDelay }}>
        <Image
          src={GHOSTS[colour]}
          alt=""
          width={70}
          height={74}
          className={`h-auto w-full [image-rendering:pixelated] ${styles.look}`}
          style={{ animationDelay }}
        />
      </div>
      <Image src="/cloud_pixel.svg" alt="" width={346} height={224} className="relative -left-[20%] -mt-2 h-auto w-[140%] max-w-none" />
    </div>
  );
}
