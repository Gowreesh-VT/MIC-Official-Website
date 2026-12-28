import type { ReactNode } from "react";
import { CloseLink } from "./CloseControl";
import GroundTicker from "./GroundTicker";
import { Backdrop, PixelCloud, SKY } from "./Scene";

interface PageShellProps {
  title: string;
  children: ReactNode;
  /** Extra decoration drawn behind the content (birds, ghosts, pipes...). Position absolutely. */
  decor?: ReactNode;
  /** Replaces the default city + bushes backdrop. Pass null for none. */
  backdrop?: ReactNode;
  /** Replaces the default two clouds. Pass null for none. */
  clouds?: ReactNode;
  /** Renders something other than the plain title in the header (keep an h1 in it). */
  header?: ReactNode;
  contentClassName?: string;
}

/**
 * Standard frame for every inner page:
 *   header row (space for the fixed logo | h1 | close X)
 *   scrollable content (the only thing that scrolls)
 *   ground ticker (the nav button sits over its right end)
 * Because header and ground are real rows, content can never slide under them.
 */
export default function PageShell({
  title,
  children,
  decor,
  backdrop = <Backdrop />,
  clouds = (
    <>
      <PixelCloud style={{ left: "1%", top: "11%", width: "clamp(120px, 19vw, 270px)" }} />
      <PixelCloud style={{ right: "3%", top: "15%", width: "clamp(110px, 20vw, 290px)" }} delay={1.6} />
    </>
  ),
  header,
  contentClassName = "",
}: PageShellProps) {
  return (
    <div className="relative isolate flex h-dvh w-full flex-col overflow-hidden" style={{ background: SKY }}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {clouds}
        {backdrop}
        {decor}
      </div>

      <header className="grid shrink-0 grid-cols-[64px_minmax(0,1fr)_64px] items-center gap-2 px-3 pt-4 pb-3 md:grid-cols-[96px_minmax(0,1fr)_96px] md:px-6 md:pt-6 md:pb-5">
        <span aria-hidden="true" />
        {header ?? <PageTitle>{title}</PageTitle>}
        <div className="justify-self-end">
          <CloseLink />
        </div>
      </header>

      <main
        tabIndex={0}
        aria-label={title}
        className="min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden overscroll-contain retro-scroll focus-visible:outline-none"
      >
        <div className={`mx-auto w-full max-w-7xl px-4 pb-10 pt-2 md:px-8 ${contentClassName}`}>{children}</div>
      </main>

      <GroundTicker className="relative z-10" />
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1
      className="text-center font-press-start leading-tight text-black"
      style={{ fontSize: "clamp(1.05rem, 4vw, 2.75rem)", textShadow: "2px 2px 0 rgba(255,255,255,0.45)" }}
    >
      {children}
    </h1>
  );
}
