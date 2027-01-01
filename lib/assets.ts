function parseDevFlag(raw: string | undefined): boolean {
  const normalized = (raw ?? "").trim().toLowerCase();
  return normalized === "true" || normalized === "1" || normalized === "dev";
}

function normalizeBaseUrl(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const USE_LOCAL_PUBLIC_ASSETS = parseDevFlag(process.env.NEXT_PUBLIC_IS_DEV);
const ASSET_BASE = USE_LOCAL_PUBLIC_ASSETS
  ? ""
  : normalizeBaseUrl(process.env.NEXT_PUBLIC_ASSET_BASE_URL);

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
 * - When `NEXT_PUBLIC_IS_DEV=true` (or `NEXT_PUBLIC_ASSET_BASE_URL` is unset), returns the local `/path` from `public/`.
 * - Otherwise returns the full URL-encoded CDN URL from `NEXT_PUBLIC_ASSET_BASE_URL`.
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
