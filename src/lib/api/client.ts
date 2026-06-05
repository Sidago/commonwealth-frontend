import type { StrapiMedia, Seo } from "@/types";

export const STRAPI =
  process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:6201";

const TOKEN = process.env.STRAPI_API_TOKEN;

// Build fetch options per-call so the token is always read at runtime.
// `next` is a Next.js extension to RequestInit — cast to avoid TS errors.
function fetchOpts(): RequestInit {
  const opts = { next: { revalidate: 3600 } } as RequestInit;
  if (TOKEN)
    (opts as Record<string, unknown>).headers = {
      Authorization: `Bearer ${TOKEN}`,
    };
  return opts;
}

// Keep REVALIDATE exported so existing callers (global.ts) still compile.
export const REVALIDATE = fetchOpts();

// ── Strapi 5 shared raw shapes ────────────────────────────────────────────────

export interface S5Media {
  id: number;
  documentId?: string;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
}

export interface S5Seo {
  id?: number;
  metaTitle: string;
  metaDescription: string;
  metaImage?: S5Media | null;
  metaKeywords?: string;
  canonicalURL?: string;
  metaRobots?: string;
  structuredData?: unknown;
}

// ── Health check ─────────────────────────────────────────────────────────────

export async function checkStrapiHealth(): Promise<void> {
  try {
    const res = await fetch(`${STRAPI}/_health`, { cache: "no-store" });
    if (res.status === 204) {
      console.log(`[Strapi] ✓ API reachable at ${STRAPI}`);
    } else {
      console.warn(`[Strapi] ⚠ API responded with unexpected status ${res.status} at ${STRAPI}`);
    }
  } catch (err) {
    console.error(`[Strapi] ✗ API unreachable at ${STRAPI}`, err);
  }
}

// ── HTTP helper ───────────────────────────────────────────────────────────────

export async function strapiGet<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${STRAPI}/api/${path}`, fetchOpts());
  } catch (err) {
    console.error(`[Strapi] ✗ network error on ${path}:`, err);
    throw err;
  }
  console.log(`[${STRAPI}] ← ${res.status} ${path}`);
  if (!res.ok) throw new Error(`Strapi ${res.status}: ${path}`);
  const json = await res.json();
  return json.data as T;
}

// ── Shared mappers ────────────────────────────────────────────────────────────

export function mediaUrl(url: string): string {
  if (url.startsWith("http")) return url;
  // /uploads/* is proxied through Next.js rewrites → avoids private-IP block
  if (url.startsWith("/uploads/")) return url;
  return `${STRAPI}${url}`;
}

export function mapMedia(m: S5Media | null | undefined): StrapiMedia | null {
  if (!m) return null;
  return {
    id: m.id,
    url: mediaUrl(m.url),
    alternativeText: m.alternativeText,
    width: m.width,
    height: m.height,
    formats: m.formats
      ? Object.fromEntries(
          Object.entries(m.formats).map(([k, v]) => [
            k,
            { ...v, url: mediaUrl(v.url) },
          ]),
        )
      : undefined,
  };
}

export function mapSeo(s: S5Seo | null | undefined): Seo | null {
  if (!s) return null;
  return {
    metaTitle: s.metaTitle,
    metaDescription: s.metaDescription,
    metaImage: mapMedia(s.metaImage),
    metaKeywords: s.metaKeywords,
    canonicalURL: s.canonicalURL,
    metaRobots: s.metaRobots,
    structuredData: s.structuredData,
  };
}
