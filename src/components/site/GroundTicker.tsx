import { getSettings } from "@/sanity/lib/content";

/** Brown ground strip with the scrolling ticker text. 72px tall. */
export default async function GroundTicker({ className = "" }: { className?: string }) {
  const { tickerText } = await getSettings();
  return (
    <div
      className={`h-[72px] shrink-0 flex items-center overflow-hidden bg-[#CC9339] border-t-8 border-[#589B00] ${className}`}
    >
      <p className="sr-only">{tickerText}</p>
      <div
        aria-hidden="true"
        className="animate-marquee font-press-start uppercase tracking-widest text-[#5E3A00] text-[10px] md:text-sm select-none"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="mx-8">
            {tickerText}
          </span>
        ))}
      </div>
    </div>
  );
}
