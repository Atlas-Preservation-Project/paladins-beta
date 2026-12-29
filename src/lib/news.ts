import { getCollection, type CollectionEntry } from "astro:content";

export type NewsEntry = CollectionEntry<"news">;

export async function getSortedNews(): Promise<NewsEntry[]> {
  const entries = await getCollection("news");
  return entries.sort((a, b) => {
    if (a.data.order !== undefined && b.data.order !== undefined) {
      return a.data.order - b.data.order;
    }
    const dateA = a.data.date?.getTime() ?? 0;
    const dateB = b.data.date?.getTime() ?? 0;
    if (dateA !== dateB) return dateB - dateA;
    return (b.data.postId ?? 0) - (a.data.postId ?? 0);
  });
}

/** Newest published entries first; `order` is used for ties or missing dates. */
export async function getLatestNews(limit?: number): Promise<NewsEntry[]> {
  const entries = await getCollection("news");
  entries.sort((a, b) => {
    const dateA = a.data.date?.getTime() ?? 0;
    const dateB = b.data.date?.getTime() ?? 0;
    if (dateA !== dateB) return dateB - dateA;
    return (a.data.order ?? 0) - (b.data.order ?? 0);
  });
  return limit ? entries.slice(0, limit) : entries;
}

export function categoryHref(category: string): string {
  return `/category/${category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}/`;
}

export function formatDate(date?: Date): string {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** WordPress-style 300px thumbnail derived from the full-size image name. */
export function getThumbnail(image: string): string {
  const match = image.match(/^(.*)(\.[a-z0-9]+)$/i);
  if (!match) return image;
  const [, stem, ext] = match;
  const suffix = stem.includes("1640x859_GT-1") ? "-300x157" : "-300x169";
  return `${stem}${suffix}${ext}`;
}

/** Builds a local srcset from the downloaded WordPress image size variants. */
export function getHeroSrcset(image: string): string {
  const fileName = image.split("/").pop() ?? "";
  const match = fileName.match(/^(.*?)(\.[a-z0-9]+)$/i);
  if (!match) return "";
  const [, stem, ext] = match;
  const sizes = fileName.includes("1640x859_GT-1")
    ? [
        ["-300x157", 300],
        ["-768x402", 768],
        ["-1024x536", 1024],
      ]
    : [
        ["-300x169", 300],
        ["-768x432", 768],
        ["-1024x576", 1024],
      ];

  const baseWidth = fileName.includes("2560x1440")
    ? 2560
    : fileName.includes("1640x859")
      ? 1640
      : 1920;

  return [
    ...sizes.map(
      ([suffix, width]) =>
        `/img/${stem}${suffix}${ext} ${width}w`,
    ),
    `${image} ${baseWidth}w`,
  ].join(", ");
}
