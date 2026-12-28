import type { SchemaTypeDefinition } from "sanity";
import { event } from "./event";
import { galleryPhoto } from "./galleryPhoto";
import { libraryImage } from "./libraryImage";
import { page } from "./page";
import { project } from "./project";
import { siteSettings } from "./siteSettings";
import { teamMember } from "./teamMember";
import { teamTenure } from "./teamTenure";

export const schemaTypes: SchemaTypeDefinition[] = [siteSettings, page, event, galleryPhoto, teamMember, teamTenure, project, libraryImage];

/** Types with a fixed set of documents: editors can change them but not add or remove any. */
export const FIXED_TYPES = new Set(["siteSettings", "page"]);

export const PAGES = [
  { id: "page-about", title: "About Us" },
  { id: "page-team", title: "Meet the Team" },
  { id: "page-gallery", title: "Gallery" },
  { id: "page-events", title: "Events" },
  { id: "page-projects", title: "Projects" },
  { id: "page-connect", title: "Connect With Us" },
];
