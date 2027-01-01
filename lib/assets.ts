function normalizeBaseUrl(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const ASSET_BASE = normalizeBaseUrl(process.env.NEXT_PUBLIC_ASSET_BASE_URL);

function encodePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized
    .split("/")
    .map((segment) => {
      if (!segment) return "";
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join("/");
}

/**
 * Resolves an image asset path for `next/image`.
 * - When `NEXT_PUBLIC_ASSET_BASE_URL` is unset, returns the raw local `/path` from `public/`.
 * - When set (with or without `https://`), returns the full URL-encoded CDN URL.
 */
export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!ASSET_BASE) {
    return normalized;
  }
  return `${ASSET_BASE}${encodePath(normalized)}`;
}

/**
 * Resolves a `<video>` or `<audio>` asset path with safe per-segment URL encoding
 * for both local `public/` files and CloudFront CDN URLs.
 */
export function mediaUrl(path: string): string {
  const encoded = encodePath(path);
  return ASSET_BASE ? `${ASSET_BASE}${encoded}` : encoded;
}
