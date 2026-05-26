import type { Global, Partner, NavigationLink } from '@/types'
import { strapiGet, mapMedia, mapSeo, mediaUrl, S5Media, S5Seo } from './client'

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5Global {
  siteName: string
  siteDescription?: string
  logo?: S5Media | null
  favicon?: S5Media | null
  socialLinks?: unknown
  navigationLinks?: unknown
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
      navigationLinks: Array.isArray(data.navigationLinks)
        ? (data.navigationLinks as NavigationLink[])
        : undefined,
      footer: data.footer,
      defaultSeo: mapSeo(data.defaultSeo),
    }
  } catch {
    const { mockGlobal } = await import('./mockData')
    return mockGlobal
  }
}

export async function getPartners(): Promise<Partner[]> {
  try {
    const data = await strapiGet<Array<{ id: number; name: string; url?: string; logo?: S5Media | null }>>(
      'partners?populate[logo][fields][0]=url'
    )
    if (!Array.isArray(data) || !data.length) {
      const { mockPartners } = await import('./mockData')
      return mockPartners
    }
    return data.map(item => ({
      id: String(item.id),
      name: item.name,
      url: item.url ?? null,
      logoUrl: item.logo?.url ? mediaUrl(item.logo.url) : undefined,
    }))
  } catch {
    const { mockPartners } = await import('./mockData')
    return mockPartners
  }
}
