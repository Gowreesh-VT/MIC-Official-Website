"use client";

import SanityImage from "@/components/site/SanityImage";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import type { SiteImage } from "@/sanity/lib/image";
import NavMenu from "./NavMenu";

interface SiteChromeProps {
  children: ReactNode;
  logo: SiteImage;
  siteName: string;
}

/** Fixed logo and navigation menu shown around every page. */
export default function SiteChrome({ children, logo, siteName }: SiteChromeProps) {
  const pathname = usePathname();

  // The Sanity Studio is a full-screen app of its own.
  if (pathname.startsWith("/studio")) return children;

  return (
    <MotionConfig reducedMotion="user">
      <Link
        href="/"
        aria-label={`${siteName} home`}
        className="fixed left-3 top-4 z-50 block w-12 md:left-6 md:top-5 md:w-[72px]"
      >
        <SanityImage src={logo.src} alt="" width={logo.width} height={logo.height} sizes="72px" className="h-auto w-full" priority />
      </Link>
      {children}
      {/* Keyed so the menu always closes after navigating. */}
      <NavMenu key={pathname} pathname={pathname} />
    </MotionConfig>
  );
}
