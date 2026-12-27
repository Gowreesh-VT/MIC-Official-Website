"use client";

import Image, { type ImageProps } from "next/image";

/** Sanity's CDN resizes and converts images itself, so skip the Next.js optimizer. */
function sanityLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const url = new URL(src);
  const largest = Number(url.searchParams.get("w")) || width;
  url.searchParams.set("w", String(Math.min(width, largest)));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  return url.href;
}

export default function SanityImage({ alt, ...props }: Omit<ImageProps, "loader">) {
  return <Image {...props} alt={alt} loader={sanityLoader} />;
}
