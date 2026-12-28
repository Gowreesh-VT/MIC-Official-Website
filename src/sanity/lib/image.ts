import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** GROQ projection every image query uses, matching RawImage. */
export const IMAGE = `{ asset, crop, hotspot, alt, "size": asset->metadata.dimensions{ width, height } }`;

export interface RawImage {
  asset: { _ref: string };
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  hotspot?: { x: number; y: number } | null;
  alt?: string | null;
  size: { width: number; height: number };
}

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position that keeps the editor's chosen focus point in view. */
  focus: string;
}

const percent = (value: number) => `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`;

/** Sanity crops and shrinks the original, so multi-megabyte uploads stay cheap to serve. */
export function toImage(image: RawImage, maxWidth: number): SiteImage {
  const { top, bottom, left, right } = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const cropWidth = image.size.width * (1 - left - right);
  const cropHeight = image.size.height * (1 - top - bottom);
  const width = Math.round(Math.min(maxWidth, cropWidth));
  const { x, y } = image.hotspot ?? { x: 0.5, y: 0.5 };

  return {
    src: builder.image(image as SanityImageSource).width(width).fit("max").url(),
    width,
    height: Math.round((width * cropHeight) / cropWidth),
    alt: image.alt ?? "",
    focus: `${percent((x - left) / (1 - left - right))} ${percent((y - top) / (1 - top - bottom))}`,
  };
}

/** A link to share outside the site: web-sized, except formats that resizing would flatten. */
export function shareUrl(assetRef: string) {
  const image = builder.image(assetRef);
  return /-(svg|gif)$/.test(assetRef) ? image.url() : image.width(2000).fit("max").auto("format").url();
}
