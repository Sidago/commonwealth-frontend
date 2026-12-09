import sanitizeHtml from 'sanitize-html'

export interface TocItem {
  id: string
  text: string
  level: 2 | 3
}

export interface ProcessedArticle {
  html: string
  byline: string | null
  toc: TocItem[]
  readingMinutes: number
}

const ALLOWED_TAGS = [
  'p', 'span', 'div', 'br', 'hr', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins', 'mark',
  'small', 'sub', 'sup', 'abbr', 'time', 'cite', 'q', 'code', 'pre', 'kbd', 'samp',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'a', 'img', 'picture', 'source', 'figure', 'figcaption',
  'blockquote', 'table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col',
  'details', 'summary', 'address', 'section', 'article', 'aside', 'header', 'footer', 'nav',
  'video', 'audio', 'iframe',
]

// Only embeds from these hosts are kept; anything else is removed.
const ALLOWED_IFRAME_HOSTS = ['www.youtube.com', 'youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com']

const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: {
    '*': ['class', 'title', 'lang', 'dir'],
    a: ['href', 'name', 'target', 'rel'],
    img: ['src', 'srcset', 'sizes', 'alt', 'width', 'height', 'loading', 'decoding'],
    source: ['src', 'srcset', 'sizes', 'type', 'media'],
    video: ['src', 'controls', 'poster', 'width', 'height', 'preload', 'loop', 'muted', 'playsinline'],
    audio: ['src', 'controls', 'preload', 'loop', 'muted'],
    iframe: ['src', 'width', 'height', 'title', 'allow', 'allowfullscreen', 'loading', 'referrerpolicy'],
    time: ['datetime'],
    abbr: ['title'],
    q: ['cite'],
    blockquote: ['cite'],
    td: ['colspan', 'rowspan', 'headers', 'scope'],
    th: ['colspan', 'rowspan', 'headers', 'scope', 'abbr'],
    col: ['span'],
    colgroup: ['span'],
    ol: ['start', 'type', 'reversed'],
    li: ['value'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesByTag: {
    img: ['http', 'https'],
    video: ['http', 'https'],
    audio: ['http', 'https'],
    source: ['http', 'https'],
  },
  allowProtocolRelative: false,
  allowedIframeHostnames: ALLOWED_IFRAME_HOSTS,
  allowedClasses: {
    figure: ['align-left', 'align-right', 'full', 'gallery'],
    div: ['gallery', 'callout'],
    p: ['lead', 'note'],
    img: ['zoomable'],
  },
  disallowedTagsMode: 'discard',
  nonTextTags: ['script', 'style', 'textarea', 'option', 'noscript', 'template'],
  transformTags: {
    a: (tagName, attribs) => {
      const next = { ...attribs }
      if (next.target === '_blank') {
        next.rel = 'noopener noreferrer'
      }
      return { tagName, attribs: next }
    },
    // Article headings: the page already renders the article title as the single H1.
    h1: 'h2',
  },
}

function stripTags(s: string): string {
  return s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&rarr;/g, '→')
}

function slugify(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'section'
}

// A leading paragraph such as "<p><em>By the Eagle Commonwealth Team</em></p>".
const BYLINE_RE = /^\s*<p[^>]*>\s*(?:<(em|i)>)?\s*By\s+([^<]+?)\s*(?:<\/(?:em|i)>)?\s*<\/p>/i

/**
 * Sanitizes CMS HTML and prepares it for the article layout:
 * - strips unsafe tags/attributes (XSS), keeps only allowed embeds
 * - pulls a leading "By ..." paragraph out as the byline (shown in the author block)
 * - adds ids to h2/h3 headings and returns a table of contents
 * - wraps tables and iframes so they scroll or keep their aspect ratio
 * - lazy-loads images
 */
export function processArticle(raw: string | null | undefined): ProcessedArticle {
  if (!raw) return { html: '', byline: null, toc: [], readingMinutes: 0 }

  let clean = sanitizeHtml(raw, sanitizeOptions)

  let byline: string | null = null
  const bylineMatch = clean.match(BYLINE_RE)
  if (bylineMatch) {
    byline = decodeEntities(bylineMatch[2]).trim()
    clean = clean.slice(bylineMatch[0].length)
  }

  const toc: TocItem[] = []
  const used = new Map<string, number>()

  let html = clean.replace(/<h([2-3])(\s[^>]*)?>([\s\S]*?)<\/h\1>/g, (_m, lvl: string, attrs = '', inner: string) => {
    const text = decodeEntities(stripTags(inner))
    const base = slugify(text)
    const count = used.get(base) ?? 0
    used.set(base, count + 1)
    const id = count === 0 ? base : `${base}-${count + 1}`
    if (text) toc.push({ id, text, level: Number(lvl) as 2 | 3 })
    return `<h${lvl} id="${id}"${attrs}>${inner}</h${lvl}>`
  })

  html = html
    .replace(/<table(\s[^>]*)?>/g, (m) => `<div class="table-wrap">${m}`)
    .replace(/<\/table>/g, '</table></div>')
    // Embeds with no allowed src were already stripped; drop any leftover empty frame.
    .replace(/<iframe(\s[^>]*)?>([\s\S]*?)<\/iframe>/g, (m) => (/\ssrc=/.test(m) ? `<div class="embed">${m}</div>` : ''))
    .replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"')

  const words = stripTags(clean).split(/\s+/).filter(Boolean).length
  return { html, byline, toc, readingMinutes: Math.max(1, Math.round(words / 220)) }
}

/** True when a CMS text field contains HTML markup (richtext) rather than plain text. */
export function isHtml(s: string): boolean {
  return /<[a-z][\s\S]*>/i.test(s)
}

/**
 * For CMS richtext fields: sanitized HTML when the value contains markup,
 * otherwise the original plain text (so existing plain-text content still renders).
 */
export function richField(s: string | null | undefined): string | undefined {
  if (!s) return undefined
  return isHtml(s) ? sanitizeHtml(s, sanitizeOptions) : s
}

/** Plain text for meta descriptions and card excerpts. */
export function plainText(s: string | null | undefined): string {
  if (!s) return ''
  return decodeEntities(stripTags(s))
}
