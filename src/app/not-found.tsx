import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PixelCloud } from "@/components/site/Scene";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const STARS = [
  [6, 12], [17, 34], [28, 8], [39, 22], [47, 5], [58, 14], [66, 30], [79, 9], [88, 26], [95, 13], [12, 58], [91, 52],
];

export default function NotFound() {
  return (
    <main
      className="relative isolate flex min-h-dvh flex-col items-center justify-center gap-10 overflow-hidden px-6"
      style={{ background: "linear-gradient(180deg,#0b1020 0%,#1b4a62 34%,#1a3a78 71%,#1d2f58 100%)" }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        {STARS.map(([left, top]) => (
          <span key={`${left}-${top}`} className="absolute h-1 w-1 bg-white" style={{ left: `${left}%`, top: `${top}%` }} />
        ))}
        <PixelCloud style={{ left: "4%", top: "18%", width: "clamp(110px, 16vw, 240px)" }} />
        <PixelCloud style={{ right: "3%", top: "10%", width: "clamp(120px, 19vw, 280px)" }} delay={1.2} />
        <PixelCloud style={{ left: "8%", bottom: "14%", width: "clamp(120px, 18vw, 270px)" }} delay={2.1} />
        <PixelCloud style={{ right: "10%", bottom: "20%", width: "clamp(100px, 14vw, 200px)" }} delay={0.6} />
      </div>

      <h1 className="w-full max-w-[760px]">
        <Image
          src="/images/you-died-404.png"
          alt="You died! Bumped into 404 error"
          width={1000}
          height={258}
          priority
          className="h-auto w-full"
        />
      </h1>
      <Link
        href="/"
        className="block w-[min(300px,80vw)] transition-transform duration-150 hover:-translate-y-1 active:translate-y-0"
      >
        <Image src="/images/respawn-button.png" alt="Respawn to home" width={340} height={70} className="h-auto w-full" />
      </Link>
    </main>
  );
}
