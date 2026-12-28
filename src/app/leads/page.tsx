import PageShell from "@/components/site/PageShell";
import { getPage, getTeam, pageMetadata } from "@/sanity/lib/content";
import TeamTabs from "./_components/TeamTabs";

export const generateMetadata = () => pageMetadata("team", "/leads");

export default async function LeadsPage() {
  const [page, members] = await Promise.all([getPage("team"), getTeam()]);

  return (
    // Wider than the default column so four cards fit side by side on desktop.
    <PageShell title={page.title} contentClassName="!max-w-[1440px]">
      <TeamTabs members={members} emptyTitle={page.emptyTitle} emptyText={page.emptyText} />
    </PageShell>
  );
}
