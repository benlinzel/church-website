import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

// Image URLs from the project details alone, apart from sanity.client.ts, so
// components that show images (the navbar's logo, on every page) don't pull
// the API client into the browser. The client is only needed at build time.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
export const dataset = "production";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto("format");
}

// Sanity puts an image's size in its asset id (image-<hash>-800x600-png).
export function imageDimensions(image: { asset?: { _ref?: string } } | undefined) {
  const match = image?.asset?._ref?.match(/-(\d+)x(\d+)-[a-z]+$/);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : undefined;
}
