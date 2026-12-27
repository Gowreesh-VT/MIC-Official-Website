import Image from "next/image";

/** Upper half of a pipe is the lower half flipped, so a "tube" has a lip at each end. */
function PipeEnd({ up = false, className = "" }: { up?: boolean; className?: string }) {
  return (
    <span
      className={`block w-full ${className}`}
      style={{
        transform: up ? "scaleY(-1)" : undefined,
        borderStyle: "solid",
        borderWidth: "0 0 24px 0",
        borderColor: "transparent",
        borderImage: "url(/green_pipe.png) 0 0 64 0 fill stretch",
        imageRendering: "pixelated",
      }}
    />
  );
}

/** Free-floating tube. Position and height come from className. */
export function Tube({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute w-[52px] flex-col ${className}`}>
      <PipeEnd up className="flex-1" />
      <PipeEnd className="-mt-px flex-1" />
    </span>
  );
}

/** Pipe growing out of the ground. */
export function GroundPipe({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute w-[52px] ${className}`}>
      <PipeEnd up className="h-full" />
    </span>
  );
}

export function FlappyBird({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute w-[72px] animate-bob ${className}`}>
      <Image
        src="/images/bird.png"
        alt=""
        width={125}
        height={88}
        className="h-auto w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </span>
  );
}
