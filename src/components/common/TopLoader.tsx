'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const subscribers = new Set<(on: boolean) => void>()
export const startLoader = () => subscribers.forEach(fn => fn(true))
export const stopLoader  = () => subscribers.forEach(fn => fn(false))

type Phase = 'idle' | 'loading' | 'done'

export default function TopLoader() {
  const [phase, setPhase] = useState<Phase>('idle')
  const pathname  = usePathname()
  const prevPath  = useRef(pathname)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const loadRef   = useRef<() => void>(() => {})
  const doneRef   = useRef<() => void>(() => {})

  const load = () => {
    clearTimeout(hideTimer.current)
    setPhase('loading')
  }

  const done = () => {
    clearTimeout(hideTimer.current)
    setPhase('done')
    hideTimer.current = setTimeout(() => setPhase('idle'), 700)
  }

  // Keep refs fresh so subscriber and event callbacks always call current closures
  useEffect(() => { loadRef.current = load; doneRef.current = done })

  useEffect(() => {
    const fn = (on: boolean) => on ? loadRef.current() : doneRef.current()
    subscribers.add(fn)
    return () => { subscribers.delete(fn) }
  }, [])

  // Pathname changed → navigation finished
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname
      doneRef.current()
    }
  }, [pathname])

  // Internal link click → navigation starting
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a')
      if (!a) return
      const href = a.getAttribute('href') ?? ''
      if (!href || /^(https?:|\/\/|#|mailto:|tel:)/.test(href)) return
      if (a.target === '_blank') return
      loadRef.current()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  if (phase === 'idle') return null

  return (
    <div
      className="fixed top-0 inset-x-0 z-[9999] pointer-events-none overflow-hidden"
      style={{ height: '3.5px' }}
      aria-hidden
    >
      {phase === 'loading' ? (
        /* Sliding segment — sweeps left→right on repeat */
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: '30%',
            background: '#000',
            animation: 'toploader-slide 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
          }}
        />
      ) : (
        /* Completion — sweeps full width then fades out */
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            background: '#000',
            transformOrigin: 'left center',
            animation: 'toploader-done 0.55s ease-out forwards',
          }}
        />
      )}
    </div>
  )
}
