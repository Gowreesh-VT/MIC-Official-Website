import EmptyState from "@/components/site/EmptyState";
import PageShell from "@/components/site/PageShell";
import { getPage, getPhotos, pageMetadata } from "@/sanity/lib/content";
import GalleryWall from "./_components/GalleryWall";

export const generateMetadata = () => pageMetadata("gallery", "/gallery");

export default async function GalleryPage() {
  const [page, photos] = await Promise.all([getPage("gallery"), getPhotos()]);

  return (
    // Clipping lets the lower pipes run down to the ground at any wall height.
    <PageShell title={page.title} contentClassName="min-h-full overflow-clip">
      {photos.length > 0 ? <GalleryWall photos={photos} /> : <EmptyState title={page.emptyTitle} text={page.emptyText} />}
    </PageShell>
  );
}
