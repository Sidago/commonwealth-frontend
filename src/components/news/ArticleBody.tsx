'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface LightboxImage {
  src: string
  alt: string
}

/**
 * Renders sanitized article HTML and adds an accessible image lightbox:
 * click or press Enter on an image to open it; Escape, backdrop click or the
 * close button closes it; arrow keys and buttons move between images.
 */
export default function ArticleBody({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [images, setImages] = useState<LightboxImage[]>([])
  const [index, setIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  // Make article images focusable buttons and collect them in document order.
  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    const imgs = Array.from(root.querySelectorAll<HTMLImageElement>('img'))
    imgs.forEach((img) => {
      img.classList.add('zoomable')
      img.setAttribute('tabindex', '0')
      img.setAttribute('role', 'button')
      img.setAttribute('aria-label', img.alt ? `Enlarge image: ${img.alt}` : 'Enlarge image')
    })
    setImages(imgs.map((img) => ({ src: img.currentSrc || img.src, alt: img.alt })))
  }, [html])

  const open = useCallback((img: HTMLImageElement) => {
    const imgs = Array.from(containerRef.current?.querySelectorAll<HTMLImageElement>('img') ?? [])
    const i = imgs.indexOf(img)
    if (i === -1) return
    triggerRef.current = img
    setIndex(i)
  }, [])

  const close = useCallback(() => {
    setIndex(null)
    triggerRef.current?.focus()
  }, [])

  const count = images.length

  const go = useCallback(
    (delta: number) => {
      setIndex((cur) => (cur === null || count === 0 ? cur : (cur + delta + count) % count))
    },
    [count],
  )

  // Lock background scroll and handle keys while open.
  useEffect(() => {
    if (index === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, go])

  const onContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.tagName === 'IMG') open(target as HTMLImageElement)
  }

  const onContainerKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.tagName === 'IMG' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      open(target as HTMLImageElement)
    }
  }

  const current = index !== null ? images[index] : null

  return (
    <>
      <div
        ref={containerRef}
        className="article-prose"
        onClick={onContainerClick}
        onKeyDown={onContainerKey}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
          onClick={close}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); close() }}
            autoFocus
            className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#FFD200] text-black w-11 h-11 flex items-center justify-center font-bold text-xl hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Close image viewer"
          >
            ×
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); go(-1) }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-[#FFD200] text-black w-11 h-11 flex items-center justify-center font-bold text-xl hover:bg-white"
                aria-label="Previous image"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); go(1) }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-[#FFD200] text-black w-11 h-11 flex items-center justify-center font-bold text-xl hover:bg-white"
                aria-label="Next image"
              >
                ›
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full object-contain"
          />

          {count > 1 && (
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs tracking-widest"
              style={{ fontFamily: 'var(--font-jetbrains)' }}>
              {(index ?? 0) + 1} / {count}
            </p>
          )}
        </div>
      )}
    </>
  )
}
