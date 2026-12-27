import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/site/SiteChrome";
import { SITE_URL } from "@/lib/site";
import { getSettings } from "@/sanity/lib/content";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start-2p",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1188EE",
};

export async function generateMetadata(): Promise<Metadata> {
  const { name, seoTitle, seoDescription, keywords, shareImage } = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seoTitle, template: `%s | ${name}` },
    description: seoDescription,
    keywords,
    authors: [{ name }],
    creator: name,
    publisher: name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      url: "/",
      title: seoTitle,
      description: seoDescription,
      siteName: name,
      images: [{ url: shareImage.src, alt: name }],
    },
  };
}

// Runs before first paint: the intro only plays on a session's first visit to "/".
const INTRO_GATE = `try{if(location.pathname!=="/"||sessionStorage.getItem("mic-intro"))document.documentElement.dataset.intro="seen"}catch(e){}`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { logo, name } = await getSettings();

  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <SiteChrome logo={logo} siteName={name}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
