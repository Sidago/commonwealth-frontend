import type { MetadataRoute } from 'next'
import { getArtworks } from '@/lib/api/artworks'
import { getArtists } from '@/lib/api/artists'
import { getNewsPosts } from '@/lib/api/news'
import { absUrl } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Staging/preview: no sitemap, so nothing is advertised to crawlers.
  if (process.env.NEXT_PUBLIC_NOINDEX === 'true') return []

  const [artworks, artists, posts] = await Promise.all([
    getArtworks(),
    getArtists(),
    getNewsPosts(),
  ])
  const now = new Date()

  const staticPages = ['/', '/about', '/mission', '/charities', '/artists', '/news'].map(
    (path) => ({
      url: absUrl(path),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: path === '/' ? 1 : 0.6,
    }),
  )

  const artworkPages = artworks
    .filter((a) => a.slug)
    .map((a) => ({
      url: absUrl(`/artwork/${a.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [a.imageUrl, ...(a.images ?? []).map((m) => m.url)]
        .filter(Boolean)
        .map(absUrl),
    }))

  const artistPages = artists
    .filter((a) => a.slug)
    .map((a) => ({
      url: absUrl(`/artists/${a.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      ...(a.portrait?.url && { images: [absUrl(a.portrait.url)] }),
    }))

  const newsPages = posts.map((p) => ({
    url: absUrl(`/news/${p.slug}`),
    lastModified: p.publishedAt ? new Date(p.publishedAt) : now,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...staticPages, ...artworkPages, ...artistPages, ...newsPages]
}
