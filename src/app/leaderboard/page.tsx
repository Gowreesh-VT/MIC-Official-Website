import PageShell from "@/components/site/PageShell";
import { Backdrop, PixelBird, PixelCloud } from "@/components/site/Scene";
import { getLeaderboard, getPage, pageMetadata } from "@/sanity/lib/content";
import Signboard from "./_components/Signboard";

export const generateMetadata = () => pageMetadata("leaderboard", "/leaderboard");

/**
 * Ropes run from the top of the screen to just behind the board. They stay put
 * while the board scrolls over them. The 64px minimum clears the logo and close X.
 */
function Ropes() {
  const rope = "absolute top-0 h-[160px] w-[10px] bg-[url('/hanging_ropes.svg')] bg-[length:100%_auto] bg-repeat-y md:w-[14px]";
  return (
    <div className="absolute left-1/2 top-0 z-10 w-[calc(100%-2rem)] max-w-[840px] -translate-x-1/2 md:w-[calc(100%-4rem)]">
      <div className={rope} style={{ left: "max(12%, 64px)" }} />
      <div className={rope} style={{ right: "max(12%, 64px)" }} />
    </div>
  );
}

export default async function LeaderboardPage() {
  const [page, entries] = await Promise.all([getPage("leaderboard"), getLeaderboard()]);

  return (
    <PageShell
      title={page.title}
      // The h1 is painted on the signboard instead of the header row.
      header={<span aria-hidden="true" />}
      backdrop={<Backdrop cityEdges />}
      clouds={
        <>
          <PixelCloud className="hidden sm:block" style={{ left: "1%", top: "21%", width: "clamp(140px, 19vw, 270px)" }} />
          <PixelCloud
            className="hidden sm:block"
            style={{ right: "1%", top: "max(13%, 90px)", width: "clamp(140px, 19vw, 270px)" }}
            delay={1.6}
          />
        </>
      }
      decor={
        <>
          <Ropes />
          <PixelBird className="hidden lg:block" style={{ left: "4%", top: "max(14%, 104px)" }} />
        </>
      }
    >
      <Signboard title={page.title} entries={entries} emptyTitle={page.emptyTitle} emptyText={page.emptyText} />
    </PageShell>
  );
}
