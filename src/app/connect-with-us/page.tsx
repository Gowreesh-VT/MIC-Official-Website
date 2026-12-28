import Image from "next/image";
import JoinButton from "@/components/site/JoinButton";
import PageShell, { PageTitle } from "@/components/site/PageShell";
import { PixelBird } from "@/components/site/Scene";
import { getPage, getSettings, getSocials, pageMetadata, type Social } from "@/sanity/lib/content";
import Pipe from "./_components/Pipe";

export const generateMetadata = () => pageMetadata("connect", "/connect-with-us");

/** Left to right: each link stands on its own pipe. */
const LANES: { id: Social["id"]; icon: string; width: number; height: number; pipe: string; bob: number }[] = [
  { id: "email", icon: "/images/mail.png", width: 132, height: 88, pipe: "h-[20dvh]", bob: 0 },
  { id: "instagram", icon: "/images/instagram.png", width: 134, height: 134, pipe: "h-[34dvh] md:[@media(max-height:700px)]:h-[27dvh]", bob: 1.2 },
  { id: "linkedin", icon: "/images/linkedin.png", width: 136, height: 135, pipe: "h-[14dvh]", bob: 2.4 },
];

export default async function ConnectPage() {
  const [page, { email, join }, socials] = await Promise.all([getPage("connect"), getSettings(), getSocials()]);

  return (
    <PageShell
      title={page.title}
      header={
        <div className="justify-self-center border-[3px] border-black bg-[#FFB59F] px-2 py-2 md:border-4 md:px-3 md:py-3 lg:px-6">
          <PageTitle>{page.title}</PageTitle>
        </div>
      }
      decor={
        <>
          {/* Hangs behind the title and note, between the first two lanes. */}
          <div className="absolute left-1/3 top-0 z-10 -translate-x-1/2">
            <Pipe hanging className="h-[35dvh] md:h-[44dvh] [@media(max-height:480px)]:hidden" />
          </div>
          <PixelBird className="left-[9%] top-[44%] z-10 md:left-1/3 md:top-[62%] md:-translate-x-1/2" />
        </>
      }
      contentClassName="flex min-h-full flex-col !px-2 !pb-0 md:!px-8"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center border-[3px] border-black bg-[#FFDED6] px-2 py-1 text-center font-ibm-plex-mono text-sm text-black md:w-fit md:flex-row md:gap-2 md:border-4 md:px-4 lg:text-base">
        <p className="text-balance pt-1 md:pt-0">{page.intro}</p>
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-10 items-center break-all font-bold text-[#A93710] underline underline-offset-4 hover:text-black"
        >
          {email}
        </a>
      </div>

      <JoinButton join={join} className="mt-4 self-center" />

      <ul className="grid flex-1 grid-cols-3 items-end pt-6">
        {LANES.map((lane) => {
          const { label, href } = socials.find((s) => s.id === lane.id)!;
          const external = href.startsWith("http");
          return (
            <li key={lane.id} className="flex flex-col items-center">
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="group mb-2 flex flex-col items-center gap-2 md:mb-3"
              >
                <span className="animate-bob" style={{ animationDelay: `${-lane.bob}s` }}>
                  <Image
                    src={lane.icon}
                    alt=""
                    width={lane.width}
                    height={lane.height}
                    className="h-auto w-12 transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-110 md:w-[68px]"
                  />
                </span>
                <span className="border-2 border-black bg-[#FFDED6] px-[3px] py-2 font-press-start text-[10px] leading-none text-black transition-colors group-hover:bg-[#A93710] group-hover:text-white md:border-4 md:px-3 md:text-sm md:leading-none">
                  {label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </span>
              </a>
              <Pipe className={lane.pipe} />
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
