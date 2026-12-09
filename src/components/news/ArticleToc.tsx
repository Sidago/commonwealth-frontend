'use client'

import { useEffect, useState } from 'react'
import type { TocItem } from '@/lib/article'

/**
 * Table of contents: a sticky sidebar on large screens with scroll-spy
 * highlighting, and a collapsible <details> block on smaller screens.
 */
export default function ArticleToc({ items, variant }: { items: TocItem[]; variant: "mobile" | "desktop" }) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    if (items.length === 0) return
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the heading closest to the top of the viewport that has been scrolled past.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
        if (visible.length > 0) {
          setActiveId(visible[0].id)
        }
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 },
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  const list = (
    <ol className="space-y-2" style={{ fontFamily: 'var(--font-hanken)', fontSize: '14px', lineHeight: 1.45 }}>
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
            <a
              href={`#${item.id}`}
              aria-current={active ? 'location' : undefined}
              className={`block py-0.5 border-l-2 pl-3 transition-colors hover:text-[#705d00] ${
                active ? 'border-[#1a1c1c] font-bold text-black' : 'border-transparent text-black/60'
              }`}
            >
              {item.text}
            </a>
          </li>
        )
      })}
    </ol>
  )

  if (variant === "mobile") return (
      <details className="lg:hidden border-2 border-[#1a1c1c] bg-white mb-10 group">
        <summary
          className="cursor-pointer list-none flex items-center justify-between px-5 py-4 font-bold uppercase"
          style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '12px', letterSpacing: '0.12em' }}
        >
          In this article
          <span aria-hidden="true" className="group-open:rotate-45 transition-transform text-lg leading-none">+</span>
        </summary>
        <div className="px-5 pb-5">{list}</div>
      </details>
  )

  return (
      <nav
        aria-label="Table of contents"
        className="sticky top-28 self-start"
      >
        <p
          className="uppercase mb-4"
          style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em' }}
        >
          In this article
        </p>
        {list}
      </nav>
  )
}
