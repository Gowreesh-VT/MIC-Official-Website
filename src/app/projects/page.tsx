import EmptyState from "@/components/site/EmptyState";
import PageShell from "@/components/site/PageShell";
import { getPage, getProjects, pageMetadata } from "@/sanity/lib/content";
import { SkyDecor } from "./_components/Creatures";
import ProjectShelf from "./_components/ProjectShelf";

export const generateMetadata = () => pageMetadata("projects", "/projects");

export default async function ProjectsPage() {
  const [page, projects] = await Promise.all([getPage("projects"), getProjects()]);

  return (
    <PageShell title={page.title} decor={<SkyDecor />}>
      {projects.length > 0 ? (
        <ProjectShelf projects={projects} intro={page.intro} />
      ) : (
        <EmptyState title={page.emptyTitle} text={page.emptyText} />
      )}
    </PageShell>
  );
}
