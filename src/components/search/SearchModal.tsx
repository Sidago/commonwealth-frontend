'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

// ── Strapi search ─────────────────────────────────────────────────────────────

const BASE = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:6201'

function absUrl(url?: string | null): string | undefined {
  if (!url) return undefined
  if (url.startsWith('http')) return url
  if (url.startsWith('/uploads/')) return url // proxied by Next.js rewrite → Strapi
  return `${BASE}${url}`
}

type ResultKind = 'artwork' | 'artist' | 'news'

interface SearchResult {
  kind: ResultKind
  id: string
  slug: string
  title: string
  meta: string
  imageUrl?: string
}

const SECTION_LABELS: Record<ResultKind, string> = {
  artwork: 'Artworks',
  artist:  'Artists',
  news:    'News',
}

function resultHref(r: SearchResult): string {
  if (r.kind === 'artwork') return `/artwork/${r.slug}`
  if (r.kind === 'artist')  return `/artists/${r.slug}`
  return `/news/${r.slug}`
}

async function strapiSearch(q: string, signal: AbortSignal): Promise<SearchResult[]> {
  const enc = encodeURIComponent(q)

  const [artRes, artistRes, newsRes] = await Promise.allSettled([
    fetch(
      `${BASE}/api/artworks` +
      `?filters[$or][0][title][$containsi]=${enc}` +
      `&filters[$or][1][artist][name][$containsi]=${enc}` +
      `&populate[images][fields][0]=url` +
      `&populate[artist][fields][0]=name` +
      `&fields[0]=title&fields[1]=slug&fields[2]=medium&fields[3]=year` +
      `&pagination[pageSize]=4&sort=title:asc`,
      { signal },
    ).then(r => r.ok ? r.json() : null),

    fetch(
      `${BASE}/api/artists` +
      `?filters[name][$containsi]=${enc}` +
      `&populate[portrait][fields][0]=url` +
      `&fields[0]=name&fields[1]=slug&fields[2]=movement&fields[3]=nationality` +
      `&pagination[pageSize]=3`,
      { signal },
    ).then(r => r.ok ? r.json() : null),

    fetch(
      `${BASE}/api/news-posts` +
      `?filters[title][$containsi]=${enc}` +
      `&filters[publishedAt][$notNull]=true` +
      `&populate[cover][fields][0]=url` +
      `&fields[0]=title&fields[1]=slug&fields[2]=category&fields[3]=publishedAt` +
      `&pagination[pageSize]=3&sort=publishedAt:desc`,
      { signal },
    ).then(r => r.ok ? r.json() : null),
  ])

  const results: SearchResult[] = []

  if (artRes.status === 'fulfilled' && artRes.value) {
    for (const item of (artRes.value.data ?? [])) {
      results.push({
        kind: 'artwork',
        id: String(item.id),
        slug: item.slug,
        title: item.title,
        meta: [item.artist?.name, item.medium, item.year?.toString()].filter(Boolean).join(' · '),
        imageUrl: absUrl(item.images?.[0]?.url),
      })
    }
  }

  if (artistRes.status === 'fulfilled' && artistRes.value) {
    for (const item of (artistRes.value.data ?? [])) {
      results.push({
        kind: 'artist',
        id: String(item.id),
        slug: item.slug ?? '',
        title: item.name,
        meta: [item.movement, item.nationality].filter(Boolean).join(' · '),
        imageUrl: absUrl(item.portrait?.url),
      })
    }
  }

  if (newsRes.status === 'fulfilled' && newsRes.value) {
    for (const item of (newsRes.value.data ?? [])) {
      results.push({
        kind: 'news',
        id: String(item.id),
        slug: item.slug,
        title: item.title,
        meta: [
          item.category?.replace('-', ' ').toUpperCase(),
          item.publishedAt ? new Date(item.publishedAt).getFullYear().toString() : '',
        ].filter(Boolean).join(' · '),
        imageUrl: absUrl(item.cover?.url),
      })
    }
  }

  return results
}

// ── Main component ────────────────────────────────────────────────────────────

export default function SearchModal() {
  const router = useRouter()
  const [open, setOpen]         = useState(false)
  const [query, setQuery]       = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [results, setResults]   = useState<SearchResult[]>([])
  // Track which query the current results belong to — used to derive loading state
  const [resultQuery, setResultQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // ── Open / close ──────────────────────────────────────────────────────────

  const openModal = useCallback(() => {
    setOpen(true); setQuery(''); setDebouncedQuery(''); setResults([]); setResultQuery(''); setSelected(0)
  }, [])

  const closeModal = useCallback(() => setOpen(false), [])

  useEffect(() => {
    window.addEventListener('app:open-search', openModal)
    return () => window.removeEventListener('app:open-search', openModal)
  }, [openModal])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open ? closeModal() : openModal() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, openModal, closeModal])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 30)
    document.body.style.overflow = 'hidden'
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [open])

  // ── Debounce query ────────────────────────────────────────────────────────

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 350)
    return () => clearTimeout(t)
  }, [query])

  // ── Live Strapi search ────────────────────────────────────────────────────

  useEffect(() => {
    const q = debouncedQuery.trim()
    if (q.length < 3) return

    const controller = new AbortController()

    void strapiSearch(q, controller.signal)
      .then(r => { setResults(r); setResultQuery(q); setSelected(0) })
      .catch(err => { if (err.name !== 'AbortError') { setResults([]); setResultQuery(q) } })

    return () => controller.abort()
  }, [debouncedQuery])

  // ── Keyboard navigation ───────────────────────────────────────────────────

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeModal(); return }
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, results.length - 1)) }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
      if (e.key === 'Enter' && results[selected]) { closeModal(); router.push(resultHref(results[selected])) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, selected, closeModal, router])

  if (!open) return null

  const dq      = debouncedQuery.trim()
  const loading  = dq.length >= 3 && dq !== resultQuery
  const isTyping = query.length >= 3 && query !== debouncedQuery
  const isIdle   = dq.length < 3
  const isEmpty  = !loading && !isTyping && !isIdle && results.length === 0

  const groups: { kind: ResultKind; items: SearchResult[] }[] = []
  for (const kind of ['artwork', 'artist', 'news'] as const) {
    const items = results.filter(r => r.kind === kind)
    if (items.length) groups.push({ kind, items })
  }

  return (
    <div
      className="fixed inset-0 z-9998 flex items-start justify-center px-4"
      style={{ paddingTop: 'clamp(40px, 8vh, 100px)', backgroundColor: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(10px)' }}
      onClick={closeModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site search"
        className="search-modal-card w-full max-w-175 flex flex-col overflow-hidden"
        style={{
          maxHeight: 'min(82vh, 680px)',
          background: '#0c0c0c',
          border: '1px solid #252525',
          boxShadow: '0 0 0 1px rgba(255,215,0,0.06), 0 48px 120px rgba(0,0,0,0.95)',
        }}
        onClick={e => e.stopPropagation()}
      >

        {/* ── Search input ── */}
        <div className="flex items-center gap-4 shrink-0"
          style={{ padding: '20px 24px', borderBottom: '1px solid #1c1c1c' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffd700" strokeWidth="2.5" className="shrink-0">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              const val = e.target.value
              setQuery(val)
              if (val.trim().length < 3) { setResults([]); setResultQuery('') }
            }}
            placeholder="Search artworks, artists, news…"
            className="flex-1 bg-transparent focus:outline-none"
            style={{ fontSize: '20px', color: '#ffffff', caretColor: '#ffd700' }}
          />
          {query ? (
            <button
              onClick={() => { setQuery(''); setDebouncedQuery(''); setResults([]); inputRef.current?.focus() }}
              className="shrink-0 transition-colors"
              style={{ color: '#444' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#aaa')}
              onMouseLeave={e => (e.currentTarget.style.color = '#444')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
              </svg>
            </button>
          ) : (
            <kbd className="hidden sm:block shrink-0"
              style={{ fontSize: '11px', fontFamily: 'monospace', color: '#3a3a3a', border: '1px solid #232323', padding: '3px 8px', lineHeight: 1.6 }}>
              ESC
            </kbd>
          )}
        </div>

        {/* ── Body ── */}
        <div className="overflow-y-auto flex-1">

          {/* Loading */}
          {loading && (
            <div style={{ padding: '56px 24px', textAlign: 'center' }}>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#333', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                Searching…
              </p>
            </div>
          )}

          {/* Typing — debounce pending */}
          {!loading && isTyping && (
            <div style={{ padding: '48px 24px', textAlign: 'center' }}>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#333', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                …
              </p>
            </div>
          )}

          {/* Idle hint */}
          {!loading && isIdle && (
            <div style={{ padding: '48px 24px 56px', textAlign: 'center' }}>
              <p style={{ fontSize: '15px', color: '#2e2e2e', marginBottom: '8px' }}>
                Search across the collection
              </p>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#252525', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Artworks · Artists · News
              </p>
            </div>
          )}

          {/* No results */}
          {isEmpty && (
            <div style={{ padding: '48px 24px', textAlign: 'center' }}>
              <p style={{ fontSize: '16px', color: '#555' }}>
                No results for <span style={{ color: '#fff' }}>&ldquo;{debouncedQuery}&rdquo;</span>
              </p>
              <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#2e2e2e', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Try a different term
              </p>
            </div>
          )}

          {/* Result groups */}
          {!loading && groups.map(({ kind, items }, gi) => (
            <div key={kind} style={{ borderTop: gi > 0 ? '1px solid #161616' : 'none' }}>

              {/* Section label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '20px 24px 10px' }}>
                <div style={{ width: '3px', height: '14px', background: '#ffd700', flexShrink: 0 }} />
                <span style={{ fontSize: '11px', fontFamily: 'monospace', fontWeight: 700, color: '#ffd700', textTransform: 'uppercase', letterSpacing: '0.18em' }}>
                  {SECTION_LABELS[kind]}
                </span>
              </div>

              {/* Items */}
              {items.map(r => {
                const idx      = results.indexOf(r)
                const isActive = idx === selected

                return (
                  <button
                    key={`${r.kind}-${r.id}`}
                    onMouseEnter={() => setSelected(idx)}
                    onClick={() => { closeModal(); router.push(resultHref(r)) }}
                    className="w-full text-left transition-colors"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '12px 24px',
                      backgroundColor: isActive ? '#ffd700' : 'transparent',
                    }}
                  >
                    {/* Thumbnail */}
                    <div style={{
                      position: 'relative', width: '56px', height: '56px', flexShrink: 0,
                      overflow: 'hidden', border: `1px solid ${isActive ? 'rgba(0,0,0,0.15)' : '#1e1e1e'}`,
                      backgroundColor: '#161616',
                    }}>
                      {r.imageUrl ? (
                        <Image fill src={r.imageUrl} alt="" className="object-cover"
                          sizes="56px"
                          style={{ filter: isActive ? 'none' : 'grayscale(100%) brightness(0.8)' }} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isActive ? '#705d00' : '#2a2a2a'} strokeWidth="1.5">
                            <rect x="3" y="3" width="18" height="18"/><circle cx="9" cy="9" r="2"/>
                            <path d="m21 15-5-5L5 21"/>
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontSize: '16px',
                        fontWeight: 600,
                        color: isActive ? '#1a1c1c' : '#e8e8e8',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                        lineHeight: 1.3,
                        marginBottom: '3px',
                      }}>
                        {r.title}
                      </p>
                      <p style={{
                        fontSize: '12px',
                        fontFamily: 'monospace',
                        color: isActive ? '#705d00' : '#505050',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {r.meta}
                      </p>
                    </div>

                    {/* Arrow */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                      stroke={isActive ? '#1a1c1c' : '#2e2e2e'} strokeWidth="2.5" style={{ flexShrink: 0 }}>
                      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                    </svg>
                  </button>
                )
              })}

              <div style={{ height: '8px' }} />
            </div>
          ))}
        </div>

        {/* ── Footer ── */}
        <div className="shrink-0" style={{ borderTop: '1px solid #161616', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          {[
            { keys: ['↑', '↓'], label: 'navigate' },
            { keys: ['↵'], label: 'open' },
            { keys: ['esc'], label: 'close' },
          ].map(({ keys, label }) => (
            <span key={label} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontFamily: 'monospace' }}>
              {keys.map(k => (
                <kbd key={k} style={{ border: '1px solid #222', padding: '2px 6px', color: '#404040', fontSize: '11px' }}>{k}</kbd>
              ))}
              <span style={{ color: '#2a2a2a' }}>{label}</span>
            </span>
          ))}
        </div>

      </div>
    </div>
  )
}
