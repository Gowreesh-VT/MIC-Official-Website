import Link from "next/link";

const SIZE = "block w-[35px] h-[33px] md:w-[53px] md:h-[50px]";
const HIT_AREA = "group inline-block shrink-0 cursor-pointer";

function CloseGlyph() {
  const press =
    "transition-transform duration-100 ease-out group-hover:translate-x-[9px] group-hover:translate-y-[9px] group-active:translate-x-[9px] group-active:translate-y-[9px]";
  return (
    <svg viewBox="0 0 82 78" fill="none" aria-hidden="true" className={SIZE}>
      <rect x="12.5" y="12.5" width="66" height="62" fill="#000809" stroke="black" strokeWidth="7" />
      <g className={press}>
        <rect x="3.5" y="3.5" width="66" height="62" fill="#F3413B" stroke="black" strokeWidth="7" />
        <path d="M25.5 22.5 47 44M47 22.5 25.5 44" stroke="#0F0F0F" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Red pixel X that navigates away (page header). */
export function CloseLink({ href = "/", label = "Back to home" }: { href?: string; label?: string }) {
  return (
    <Link href={href} aria-label={label} className={HIT_AREA}>
      <CloseGlyph />
    </Link>
  );
}

/** Red pixel X that runs a handler (modals). */
export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className={HIT_AREA}>
      <CloseGlyph />
    </button>
  );
}
