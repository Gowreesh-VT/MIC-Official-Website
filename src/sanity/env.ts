/** Public identifiers, not secrets. Override with env vars to point at another dataset. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "v242o7ll";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-01-01";
