"use client";

import Image from "next/image";
import SanityImage from "@/components/site/SanityImage";
import { useEffect, useRef } from "react";
import { SKY } from "@/components/site/Scene";
import type { SiteImage } from "@/sanity/lib/image";

/**
 * "skipped" starts the home page animations now; "done" leaves the ones already
 * timed to follow the intro alone; "seen" is for every later visit to the page.
 */
function markSeen(how: "skipped" | "done") {
  if (document.documentElement.dataset.intro) return;
  document.documentElement.dataset.intro = how;
  try {
    sessionStorage.setItem("mic-intro", "1");
  } catch {
    // Storage can be blocked; the intro then simply replays on the next load.
  }
}

/**
 * Two-second title card over the home page. The timing lives entirely in CSS,
 * so it clears itself even if JavaScript is slow. Any click or key skips it.
 */
export default function Intro({ logo, siteName }: { logo: SiteImage; siteName: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const leave = () => {
      if (root.dataset.intro) root.dataset.intro = "seen";
    };
    if (root.dataset.intro) return leave;
    const skip = (e: KeyboardEvent) => {
      if (root.dataset.intro) return;
      // Don't let the skip key also activate the menu underneath.
      if (e.key === "Enter" || e.key === " ") e.preventDefault();
      e.stopImmediatePropagation();
      markSeen("skipped");
    };
    window.addEventListener("keydown", skip, { capture: true, once: true });
    return () => {
      window.removeEventListener("keydown", skip, { capture: true });
      leave();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="intro fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-8 px-6"
      style={{ background: SKY }}
      onClick={() => markSeen("skipped")}
      onAnimationEnd={(e) => {
        if (e.target === ref.current) markSeen("done");
      }}
    >
      <SanityImage
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        sizes="176px"
        priority
        className="intro-logo h-auto w-32 md:w-44"
      />
      <p className="intro-text text-center font-press-start text-sm leading-loose text-white [text-shadow:2px_2px_0_#003399] md:text-xl">
        {siteName}
      </p>
      <div className="intro-text relative w-64 md:w-96">
        <div className="intro-bird absolute -top-9 w-9 -translate-x-1/2">
          <Image src="/pixel_bird.svg" alt="" width={36} height={26} priority className="h-auto w-full" />
        </div>
        <div className="h-5 border-4 border-black bg-white">
          <div className="intro-fill h-full bg-[#589B00]" />
        </div>
      </div>
    </div>
  );
}
