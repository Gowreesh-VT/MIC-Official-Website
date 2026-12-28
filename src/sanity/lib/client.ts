import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caches the results, so read the source directly rather than a second, possibly stale cache.
  useCdn: false,
  perspective: "published",
});

/** Every query carries this tag; the webhook in /api/revalidate expires it. */
export const SANITY_TAG = "sanity";

export function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  return client.fetch<T>(query, params, {
    // The webhook refreshes pages at once. Five minutes is the fallback if it is missing or fails.
    next: { tags: [SANITY_TAG], revalidate: 300 },
  });
}
