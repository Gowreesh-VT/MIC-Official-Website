import type { Metadata } from "next";
import Image from "next/image";
import HomeMenu from "@/components/home/HomeMenu";
import Intro from "@/components/home/Intro";
import GroundTicker from "@/components/site/GroundTicker";
import JoinButton from "@/components/site/JoinButton";
import { Backdrop, PixelBird, PixelCloud, SKY } from "@/components/site/Scene";
import { getSettings, getSocials } from "@/sanity/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [settings, socials] = await Promise.all([getSettings(), getSocials()]);

  return (
    <>
      <Intro logo={settings.logo} siteName={settings.name} />
      <div className="relative isolate flex min-h-dvh flex-col overflow-hidden" style={{ background: SKY }}>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <PixelCloud style={{ left: "0%", top: "14%", width: "clamp(150px, 31vw, 450px)" }} />
          <PixelCloud style={{ right: "-4%", top: "5%", width: "clamp(150px, 31vw, 450px)" }} delay={1.2} />
          <PixelCloud style={{ right: "4%", top: "36%", width: "clamp(140px, 29vw, 420px)" }} delay={2.4} />
          <Backdrop cityEdges />
          <PixelBird style={{ right: "12%", top: "21%" }} />
        </div>

        <ul className="absolute right-4 top-4 z-40 flex items-center gap-3 md:right-6">
          {socials.map(({ id, label, href, icon }) => (
            <li key={id}>
              <a
                href={href}
                aria-label={label}
                {...(id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="group relative block h-10 w-10 md:h-12 md:w-12"
              >
                <span className="absolute bottom-0 right-0 h-[calc(100%-6px)] w-[calc(100%-6px)] rounded-[2px] border-[3px] border-black bg-[#000809]" />
                <span className="absolute left-0 top-0 h-[calc(100%-6px)] w-[calc(100%-6px)] transition-transform duration-200 ease-out group-hover:translate-x-[6px] group-hover:translate-y-[6px]">
                  <Image src={icon} alt="" fill sizes="48px" className="object-contain" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <main className="flex flex-1 flex-col items-center pb-6">
          {/* Sized by width and height so the sign and menu both fit short screens. */}
          <div className="w-[min(90vw,700px,max(300px,min(54vw,70svh)))]">
            <div aria-hidden="true" className="flex h-[clamp(72px,11svh,130px)] justify-between px-[8%]">
              {[0, 1].map((i) => (
                <span
                  key={i}
                  className="w-[14px] bg-[url('/hanging_ropes.svg')] bg-contain bg-top bg-repeat-y"
                />
              ))}
            </div>
            <div className="relative aspect-[895/455] w-full [container-type:inline-size]">
              <Image src="/signboard.svg" alt="" fill priority className="object-contain" />
              <h1
                aria-label={settings.name}
                className="absolute inset-0 flex flex-col justify-center pl-[9.5%] font-super-mario text-[12.6cqw] uppercase leading-none text-[#F8A899] [text-shadow:0.06em_0.06em_0_#000,0_0.06em_0_#000,0.06em_0_0_#000]"
              >
                {settings.signboardLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
            </div>
          </div>
          <div className="mt-[clamp(8px,2svh,24px)]">
            <HomeMenu />
          </div>
          <JoinButton join={settings.join} className="mt-[clamp(10px,2.5svh,28px)]" />
        </main>

        <GroundTicker className="relative z-10" />
      </div>
    </>
  );
}
