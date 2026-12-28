"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/site";

export default function NavMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="fixed bottom-[10px] right-4 z-[60] flex flex-col items-end gap-4 md:right-7">
      {open && (
        <nav
          id="site-menu"
          aria-label="Site"
          className="retro-scroll max-h-[calc(100dvh-110px)] w-[272px] overflow-y-auto border-[3px] border-[#1B7A9E] bg-[#0A1E3C]/95 p-2 font-press-start"
        >
          {NAV_ITEMS.map((item) => {
            const current = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`flex items-center gap-3 border-[3px] px-3 py-2 text-[11px] tracking-wider text-white transition-colors duration-150 hover:border-[#1A3A5C] hover:bg-[#0A1A2E] focus-visible:border-white ${
                  current ? "border-[#1B7A9E] bg-[#123A5C]" : "border-transparent"
                }`}
                onClick={() => setOpen(false)}
              >
                <Image src={`/cube/${item.id}.svg`} alt="" width={30} height={30} className="h-auto shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls={open ? "site-menu" : undefined}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center transition-transform duration-100 hover:scale-110 active:scale-95"
      >
        <Image src={open ? "/close_button.svg" : "/nav_menu.svg"} alt="" width={38} height={38} />
      </button>
    </div>
  );
}
