"use client";

import dynamic from "next/dynamic";

/** The Studio is a browser-only app: rendering it on the server crashes. */
const Studio = dynamic(() => import("./StudioApp"), { ssr: false });

export default Studio;
