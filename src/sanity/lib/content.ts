import type { Metadata } from "next";
import { sanityFetch } from "./client";
import { IMAGE, toImage, type RawImage, type SiteImage } from "./image";

/* ── Site settings ─────────────────────────────────────────── */

export interface SiteSettings {
  name: string;
  signboardLines: string[];
  logo: SiteImage;
  tenure: string;
  tickerText: string;
  email: string;
  instagram: string;
  linkedin: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  shareImage: SiteImage;
  /** Null while recruitment is closed. */
  join: { label: string; href: string } | null;
}

type RawSettings = Omit<SiteSettings, "logo" | "shareImage" | "keywords" | "join"> & {
  logo: RawImage;
  shareImage: RawImage | null;
  keywords: string[] | null;
  joinOpen?: boolean;
  joinUrl?: string;
  joinLabel?: string;
};

export async function getSettings(): Promise<SiteSettings> {
  const raw = await sanityFetch<RawSettings | null>(
    `*[_id == "siteSettings"][0]{ ..., logo${IMAGE}, "shareImage": select(defined(shareImage.asset) => shareImage${IMAGE}) }`,
  );
  if (!raw) throw new Error("Sanity has no published “Site settings” document.");
  return {
    ...raw,
    logo: toImage(raw.logo, 600),
    shareImage: toImage(raw.shareImage ?? raw.logo, 1200),
    keywords: raw.keywords ?? [],
    join: raw.joinOpen && raw.joinUrl ? { label: raw.joinLabel || "Join the club", href: raw.joinUrl } : null,
  };
}

export interface Social {
  id: "email" | "instagram" | "linkedin";
  label: string;
  href: string;
  /** Square pixel icon. Theme artwork, so it lives in the repo. */
  icon: string;
}

export async function getSocials(): Promise<Social[]> {
  const { email, instagram, linkedin } = await getSettings();
  return [
    { id: "instagram", label: "Instagram", href: instagram, icon: "/insta_pixel.svg" },
    { id: "linkedin", label: "LinkedIn", href: linkedin, icon: "/linkedin_pixel.svg" },
    { id: "email", label: "Email", href: `mailto:${email}`, icon: "/mail_pixel.svg" },
  ];
}

/* ── Page text ─────────────────────────────────────────────── */

export type PageId = "about" | "team" | "gallery" | "events" | "projects" | "connect";

export interface PageText {
  title: string;
  seoDescription: string;
  intro?: string;
  emptyTitle?: string;
  emptyText?: string;
  contactTitle?: string;
  cards?: { _key: string; title: string; text: string }[];
}

export async function getPage(id: PageId): Promise<PageText> {
  const page = await sanityFetch<PageText | null>(`*[_id == $id][0]`, { id: `page-${id}` });
  if (!page) throw new Error(`Sanity has no published “page-${id}” document.`);
  return page;
}

/** Title, description, canonical URL and share card for one route. */
export async function pageMetadata(id: PageId, path: string): Promise<Metadata> {
  const [page, settings] = await Promise.all([getPage(id), getSettings()]);
  return {
    title: page.title,
    description: page.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: settings.name,
      url: path,
      title: `${page.title} | ${settings.name}`,
      description: page.seoDescription,
      images: [{ url: settings.shareImage.src, alt: settings.name }],
    },
  };
}

/* ── Collections ───────────────────────────────────────────── */

export interface ClubEvent {
  _id: string;
  title: string;
  summary: string;
  details: string;
  /** Calendar days at the venue (IST), as YYYY-MM-DD. endDate is inclusive. */
  startDate: string;
  endDate: string;
}

/** Latest first. Ordering by end date keeps live and upcoming events above every past one. */
export const getEvents = () =>
  sanityFetch<ClubEvent[]>(
    `*[_type == "event"]{ _id, title, summary, details, startDate, "endDate": coalesce(endDate, startDate) }
      | order(endDate desc, startDate desc)`,
  );

export interface GalleryPhoto {
  _id: string;
  title: string;
  description: string;
  /** "October 2024" */
  date: string;
  image: SiteImage;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export async function getPhotos(): Promise<GalleryPhoto[]> {
  const photos = await sanityFetch<(Omit<GalleryPhoto, "image"> & { image: RawImage })[]>(
    `*[_type == "galleryPhoto" && defined(image.asset)] | order(date desc, title asc){ _id, title, description, date, image${IMAGE} }`,
  );
  return photos.map((photo) => {
    const [year, month] = photo.date.split("-");
    return { ...photo, date: `${MONTHS[Number(month) - 1]} ${year}`, image: toImage(photo.image, 1400) };
  });
}

export type TeamGroup = "board" | "cabinet" | "departments";

export interface Member {
  _id: string;
  name: string;
  role: string;
  group: TeamGroup;
  tenure: string;
  photo: SiteImage | null;
  linkedin: string | null;
}

export interface Team {
  /** Newest first. The first one is the current tenure. */
  tenures: string[];
  members: Member[];
}

/** The current tenure and every past one with people in it. A later tenure stays hidden while editors fill it in. */
export async function getTeam(): Promise<Team> {
  const { current, members } = await sanityFetch<{
    current: string;
    members: (Omit<Member, "photo"> & { photo: RawImage | null })[];
  }>(
    `{
      "current": *[_id == "siteSettings"][0].tenure,
      "members": *[_type == "teamMember" && tenure <= *[_id == "siteSettings"][0].tenure] | order(order asc, name asc){
        _id, name, role, group, tenure, linkedin, "photo": select(defined(photo.asset) => photo${IMAGE})
      }
    }`,
  );
  return {
    tenures: [...new Set([current, ...members.map((member) => member.tenure).sort().reverse()])],
    members: members.map((member) => ({ ...member, photo: member.photo && toImage(member.photo, 400) })),
  };
}

export interface Project {
  _id: string;
  title: string;
  status: "Completed" | "In Progress" | "Pending";
  description: string;
  techStack: string[];
  codeUrl: string | null;
  demoUrl: string | null;
  screenshot: SiteImage | null;
  ballColor: string | null;
}

export async function getProjects(): Promise<Project[]> {
  const projects = await sanityFetch<(Omit<Project, "screenshot"> & { screenshot: RawImage | null })[]>(
    `*[_type == "project"] | order(order asc, title asc){
      _id, title, status, description, "techStack": coalesce(techStack, []), codeUrl, demoUrl, ballColor,
      "screenshot": select(defined(screenshot.asset) => screenshot${IMAGE})
    }`,
  );
  return projects.map((project) => ({
    ...project,
    screenshot: project.screenshot && toImage(project.screenshot, 1400),
  }));
}
