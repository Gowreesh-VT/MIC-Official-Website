import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_TAG } from "@/sanity/lib/client";

/** Called by the Sanity webhook on every publish, edit and delete. */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });

  // Also waits briefly so the refetch cannot read the old version.
  const { isValidSignature } = await parseBody(request, secret);
  if (!isValidSignature) return Response.json({ message: "Invalid signature" }, { status: 401 });

  // expire: 0 makes the very next visitor get the new content instead of the stale page.
  revalidateTag(SANITY_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
