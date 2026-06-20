/**
 * Generates a deterministic Unsplash image URL based on a keyword query.
 * Uses a curated pool of high-quality tech/cyberpunk photos mapped via hash
 * so the same keyword always returns the same image (no API key required).
 */
const UNSPLASH_PHOTO_POOL = [
  "1518770660439-4636190af475",
  "1550751827-4bd374c3f58b",
  "1451187580459-43490279c0fa",
  "1488599518500-9155b99a9ae2",
  "1517694712202-14dd9538aa97",
  "1504639725590-34d0984388bd",
  "1531482615713-77563d2991e2",
  "1618477388951-5f6a5f99ea0a",
  "1633356122544-f134324a6cee",
  "1555066931-4365d14bab8c",
  "1460925895917-afdab827c52f",
  "1551288049-bebda4e38f71",
];

function hashQuery(query: string): number {
  return query.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

export function getUnsplashUrl(
  query: string,
  width = 1600,
  height = 900
): string {
  const index = hashQuery(query) % UNSPLASH_PHOTO_POOL.length;
  const photoId = UNSPLASH_PHOTO_POOL[index];
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export function getUnsplashSourceUrl(
  query: string,
  width = 1600,
  height = 900
): string {
  const keywords = query.replace(/\s+/g, ",");
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(keywords)}`;
}
