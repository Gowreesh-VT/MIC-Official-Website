"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NAV_ITEMS } from "@/lib/site";
import styles from "./Home.module.css";

const ITEMS = NAV_ITEMS.filter((item) => item.id !== "home");

/** Game-style start menu: arrow keys, hover and Tab all move the selector. */
export default function HomeMenu() {
  const [selected, setSelected] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (document.getElementById("site-menu")) return;
      e.preventDefault();
      const active = links.current.indexOf(document.activeElement as HTMLAnchorElement);
      const step = e.key === "ArrowDown" ? 1 : -1;
      // The first press lands on the item that already shows the selector.
      const next = active === -1 ? selected : (active + step + ITEMS.length) % ITEMS.length;
      links.current[next]?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <nav aria-label="Main" className="font-press-start">
      <ul className="flex flex-col items-center">
        {ITEMS.map((item, i) => {
          const active = i === selected;
          return (
            <li key={item.id} className={styles.rise} style={{ "--i": i } as CSSProperties}>
              <Link
                ref={(el) => {
                  links.current[i] = el;
                }}
                href={item.href}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                className={`relative block px-8 py-[clamp(5px,0.9svh,9px)] text-[clamp(13px,1.5vw,19px)] leading-tight transition-[color,transform] duration-150 !shadow-none !outline-none ${
                  active
                    ? "translate-x-1 text-white [text-shadow:2px_2px_0_#003399,-1px_-1px_0_#003399,1px_-1px_0_#003399,-1px_1px_0_#003399]"
                    : "text-[#0B45BD] [text-shadow:2px_0_0_#fff,-2px_0_0_#fff,0_2px_0_#fff,0_-2px_0_#fff,1px_1px_0_#fff,-1px_-1px_0_#fff]"
                }`}
              >
                {active && (
                  <span aria-hidden="true" className={`absolute left-1 text-[#0000ff] ${styles.cursor}`}>
                    ▶
                  </span>
                )}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
