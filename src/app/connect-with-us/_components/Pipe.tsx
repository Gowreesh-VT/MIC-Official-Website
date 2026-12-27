/* Flat colour bands sampled from the original pipe artwork. */
const bands = (stops: [string, number][]) => {
  let from = 0;
  const parts = stops.map(([colour, to]) => {
    const part = `${colour} ${from}% ${to}%`;
    from = to;
    return part;
  });
  return `linear-gradient(90deg, ${parts.join(", ")})`;
};

const STRIPES = bands([
  ["#1FA834", 8],
  ["#42BE38", 13],
  ["#65D040", 23],
  ["#1BA030", 68],
  ["#00722B", 81],
  ["#004D26", 94],
  ["#006B24", 100],
]);

interface PipeProps {
  /** Total height, set with Tailwind height classes. */
  className: string;
  /** Hangs from above: the rim is at the lower end. */
  hanging?: boolean;
}

/** Flappy Bird pipe. Its open end sits flush with whatever it grows out of. */
export default function Pipe({ className, hanging = false }: PipeProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex w-[60px] items-center md:w-[112px] ${
        hanging ? "flex-col-reverse" : "flex-col"
      } ${className}`}
    >
      <div
        className="h-7 w-full shrink-0 border-[3px] border-[#00141F] md:h-11 md:border-4"
        style={{ background: STRIPES }}
      />
      <div
        className="min-h-0 w-[88%] flex-1 border-x-[3px] border-[#00141F] md:border-x-4"
        style={{ background: STRIPES }}
      />
    </div>
  );
}
