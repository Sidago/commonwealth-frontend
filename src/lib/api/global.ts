import type { Global, Partner } from '@/types'
import { STRAPI, REVALIDATE, strapiGet, mapMedia, mapSeo, mediaUrl, S5Media, S5Seo } from './client'

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5Global {
  siteName: string
  siteDescription?: string
  logo?: S5Media | null
  favicon?: S5Media | null
  socialLinks?: unknown
  footer?: string
  defaultSeo?: S5Seo | null
}

// ── API ───────────────────────────────────────────────────────────────────────

export async function getGlobal(): Promise<Global> {
  try {
    const data = await strapiGet<S5Global>(
      'global' +
      '?populate[logo][fields][0]=url&populate[logo][fields][1]=alternativeText' +
      '&populate[favicon][fields][0]=url' +
      '&populate[defaultSeo][populate]=metaImage',
    )
    if (!data) throw new Error('No global data')
    return {
      siteName: data.siteName,
      siteDescription: data.siteDescription,
      logo: mapMedia(data.logo),
      favicon: mapMedia(data.favicon),
      socialLinks: data.socialLinks,
      footer: data.footer,
      defaultSeo: mapSeo(data.defaultSeo),
    }
  } catch {
    const { mockGlobal } = await import('./mockData')
    return mockGlobal
  }
}

/** Legacy — no Partner collection type in Strapi yet; falls back to mock data. */
export async function getPartners(): Promise<Partner[]> {
  try {
    const res = await fetch(`${STRAPI}/api/partners?populate=logo`, REVALIDATE)
    if (!res.ok) throw new Error(`Strapi ${res.status}: partners`)
    const json = await res.json()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (json.data as any[]).map(item => ({
      id: String(item.id),
      name: item.name,
      url: item.url,
      logoUrl: item.logo?.url ? mediaUrl(item.logo.url) : undefined,
    }))
  } catch {
    const { mockPartners } = await import('./mockData')
    return mockPartners
  }
}
