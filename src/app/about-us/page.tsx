import PageShell from "@/components/site/PageShell";
import { PixelCloud } from "@/components/site/Scene";
import { getPage, pageMetadata } from "@/sanity/lib/content";
import ContactPanel from "./_components/ContactPanel";
import Ghost from "./_components/Ghost";
import InfoCard from "./_components/InfoCard";
import PacManLane from "./_components/PacMan";

export const generateMetadata = () => pageMetadata("about", "/about-us");

/** Teal, yellow, pink. Theme artwork, so it stays with the page. */
const FRAMES = ["aboutusaqua", "aboutusyellow", "aboutuspink"].map((name) => `/images/about_us_assets/${name}.png`);

export default async function AboutUsPage() {
  const page = await getPage("about");
  const [first, second, third] = (page.cards ?? []).map((card, i) => (
    <InfoCard key={card._key} id={card._key} title={card.title} text={card.text} frame={FRAMES[i % FRAMES.length]} />
  ));

  return (
    <PageShell
      title={page.title}
      contentClassName="flex min-h-full flex-col lg:justify-evenly"
      clouds={
        // Kept beside the title: anywhere lower they end up half hidden behind the cards.
        <>
          <PixelCloud className="hidden md:block" style={{ left: "14%", top: "3%", width: "clamp(80px, 9vw, 130px)" }} />
          <PixelCloud className="hidden md:block" style={{ right: "13%", top: "4%", width: "clamp(80px, 10vw, 140px)" }} delay={1.6} />
        </>
      }
    >
      {/* Characters live in their own rows (phones) or columns (desktop), so they never cover text. */}
      <div className="grid pt-10 lg:grid-cols-[minmax(0,1fr)_84px_minmax(0,1fr)_84px_minmax(0,1fr)]">
        {first}
        <div className="mx-auto flex w-full max-w-lg items-center gap-3 pb-10 pt-8 lg:items-end lg:justify-center lg:py-6">
          <PacManLane className="min-w-0 flex-1 lg:hidden" />
          <Ghost colour="blue" />
        </div>
        {second}
        <div className="flex justify-center pb-10 pt-8 lg:items-start lg:py-12">
          <Ghost colour="orange" delay={1} />
        </div>
        {third}
      </div>

      <PacManLane className="my-8 hidden lg:block" />

      <div className="pt-8 lg:pt-0">
        <ContactPanel title={page.contactTitle ?? "Contact Us"} />
      </div>
    </PageShell>
  );
}
