"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

/** The Sanity editing app, with its browser-only config. */
export default function StudioApp() {
  return <NextStudio config={config} />;
}
