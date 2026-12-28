import type { SiteSettings } from "@/sanity/lib/content";

/** Link to the recruitment portal. Shows nothing while recruitment is switched off in Site settings. */
export default function JoinButton({ join, className = "" }: { join: SiteSettings["join"]; className?: string }) {
  if (!join) return null;

  return (
    <a href={join.href} target="_blank" rel="noopener noreferrer" className={`group relative inline-block h-[54px] ${className}`}>
      {/* Fixed black base: the face drops onto it when pressed. */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[6px] rounded-[8px] bg-black" />
      <span className="relative flex h-12 items-center justify-center rounded-[8px] border-4 border-black bg-[#FFD23F] px-5 font-press-start text-xs uppercase text-black transition-transform duration-100 group-hover:translate-y-[2px] group-active:translate-y-[6px] md:text-sm">
        {join.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
    </a>
  );
}
