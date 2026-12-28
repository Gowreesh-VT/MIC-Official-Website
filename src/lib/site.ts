/** Vercel sets this to the project's production domain, so a new custom domain needs no code change. */
export const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "www.microsoftinnovationsclub.in"}`;

/** Routes are code, so the menu lives here. Everything else on the site comes from Sanity. */
export const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About Us", href: "/about-us" },
  { id: "board", label: "Our Team", href: "/leads" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "events", label: "Events", href: "/events" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "connect", label: "Connect With Us", href: "/connect-with-us" },
] as const;
