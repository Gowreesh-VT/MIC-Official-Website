"use client";

import Image from "next/image";
import SanityImage from "@/components/site/SanityImage";
import { useState } from "react";
import type { Member } from "@/sanity/lib/content";

const CORNERS = ["left-[2px] top-[2px]", "right-[2px] top-[2px]", "left-[2px] bottom-[2px]", "right-[2px] bottom-[2px]"];

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

interface MemberCardProps extends Member {
  /** Load the photo at once: true for the open tab, whose cards are what visitors came to see. */
  eager: boolean;
}

export default function MemberCard({ name, role, photo, linkedin, eager }: MemberCardProps) {
  const [failed, setFailed] = useState(false);
  const hasLongWord = name.split(" ").some((word) => word.length > 10);

  return (
    <article className="relative flex w-full flex-col rounded-[10px] border-4 border-black bg-[#FFB59F] p-1">
      {CORNERS.map((corner) => (
        <span key={corner} aria-hidden="true" className={`absolute h-1 w-1 bg-black ${corner}`} />
      ))}

      <p className="flex min-h-[45px] items-center justify-center rounded-[15px] border-b-4 border-black bg-[#A93710] px-2 py-2 text-center font-press-start text-xs uppercase leading-snug text-white">
        {role}
      </p>

      <div className="flex min-h-[150px] flex-1 items-center justify-between gap-3 rounded-[15px] bg-[#FFDED6] py-4 pl-3 pr-3 min-[360px]:pl-4 min-[360px]:pr-5">
        <div className="min-w-0">
          <h2
            className={`font-press-start uppercase leading-relaxed text-[#1B1B1B] ${
              hasLongWord ? "text-xs" : "text-sm"
            }`}
          >
            {/* Keep a trailing initial on the same line as the word before it. */}
            {name.replace(/ (\S)$/, "\u00a0$1")}
          </h2>
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on LinkedIn (opens in a new tab)`}
              className="mt-3 block w-10 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <Image src="/linkedin_pixel.svg" alt="" width={40} height={40} className="h-auto w-full" />
            </a>
          )}
        </div>

        {/* Initials sit underneath, so they also cover the time a photo takes to load. */}
        <div className="relative h-[92px] w-[88px] shrink-0 overflow-hidden border-4 border-black bg-[#A93710] min-[360px]:h-[107px] min-[360px]:w-[104px]">
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pl-1 font-press-start text-[28px] text-[#FFDED6] [text-shadow:3px_3px_0_#000]"
          >
            {initials(name)}
          </span>
          {photo && !failed && (
            <SanityImage
              src={photo.src}
              alt={`Portrait of ${name}`}
              fill
              sizes="104px"
              loading={eager ? "eager" : "lazy"}
              className="object-cover"
              style={{ objectPosition: photo.focus }}
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>
    </article>
  );
}
