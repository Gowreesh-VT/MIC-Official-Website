import EmptyState from "@/components/site/EmptyState";
import PageShell from "@/components/site/PageShell";
import { PixelBird } from "@/components/site/Scene";
import { getEvents, getPage, pageMetadata } from "@/sanity/lib/content";
import EventGrid from "./_components/EventGrid";

export const generateMetadata = () => pageMetadata("events", "/events");

export default async function EventsPage() {
  const [page, events] = await Promise.all([getPage("events"), getEvents()]);

  return (
    <PageShell title={page.title} decor={<PixelBird className="hidden md:block" style={{ right: "12%", top: 40 }} />}>
      {events.length > 0 ? <EventGrid events={events} /> : <EmptyState title={page.emptyTitle} text={page.emptyText} />}
    </PageShell>
  );
}
