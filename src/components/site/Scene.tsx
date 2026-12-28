import Image from "next/image";
import type { CSSProperties } from "react";

export const SKY =
  "linear-gradient(180deg,#1188EE 0%,#0E8AEA 24.52%,#1093EB 35.07%,#1197EC 45.67%,#16B6F4 52.35%,#10CBF1 56.04%,#0FC6F1 59.73%,#15DEF0 64.76%,#15DEF0 81.25%)";

interface PixelCloudProps {
  /** Any CSS position/size, e.g. { left: "2%", top: "10%", width: "clamp(120px, 20vw, 300px)" } */
  style: CSSProperties;
  className?: string;
  /** Seconds. Use different values so clouds do not move in lockstep. */
  delay?: number;
}

export function PixelCloud({ style, className = "", delay = 0 }: PixelCloudProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute pointer-events-none select-none animate-bob ${className}`}
      style={{ animationDelay: `${-delay}s`, ...style }}
    >
      <Image src="/cloud_pixel.svg" alt="" width={346} height={224} className="w-full h-auto" />
    </div>
  );
}

export function PixelBird({ style, className = "" }: { style?: CSSProperties; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute pointer-events-none select-none animate-bob w-9 md:w-14 ${className}`}
      style={style}
    >
      <Image src="/pixel_bird.svg" alt="" width={56} height={40} className="w-full h-auto" />
    </div>
  );
}

const strip = (src: string, bottom: number, height: string, zIndex: number): CSSProperties => ({
  bottom,
  height,
  zIndex,
  backgroundImage: `url('${src}')`,
  backgroundRepeat: "repeat-x",
  backgroundPosition: "bottom",
  backgroundSize: "auto 100%",
});

/** Cloud bank, city and bushes. `cityEdges` keeps the middle clear for text. */
export function Backdrop({ cityEdges = false }: { cityEdges?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-x-0" style={strip("/big_cloud.svg", 72, "40vh", 2)} />
      {cityEdges ? (
        <>
          <div className="absolute inset-x-0 lg:hidden" style={strip("/cityscape.svg", 72, "28vh", 3)} />
          <div
            className="absolute left-0 hidden w-[36%] lg:block"
            style={{ ...strip("/cityscape.svg", 72, "28vh", 3), backgroundRepeat: "no-repeat", backgroundPosition: "bottom left" }}
          />
          <div
            className="absolute right-0 hidden w-[36%] lg:block"
            style={{ ...strip("/cityscape.svg", 72, "28vh", 3), backgroundRepeat: "no-repeat", backgroundPosition: "bottom right" }}
          />
        </>
      ) : (
        <div className="absolute inset-x-0" style={strip("/cityscape.svg", 72, "28vh", 3)} />
      )}
      <div className="absolute inset-x-0" style={strip("/pixel_bushes.svg", 62, "16vh", 4)} />
    </div>
  );
}
