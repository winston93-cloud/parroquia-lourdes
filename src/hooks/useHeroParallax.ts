'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Parallax real vía scroll de ventana (no useScroll de Framer).
 * Evita fallar cuando un padre (vista-stage) tiene transform.
 */
export function useHeroParallax(maxPx = 120): {
  sectionRef: React.RefObject<HTMLElement | null>
  mediaRef: React.RefObject<HTMLDivElement | null>
} {
  const sectionRef = useRef<HTMLElement | null>(null)
  const mediaRef = useRef<HTMLDivElement | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const media = mediaRef.current
    if (!section || !media) return

    if (reduce) {
      media.style.transform = 'translate3d(0, 0, 0)'
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const h = Math.max(rect.height, 1)
      // 0 = hero al tope; 1 = hero ya salió por arriba
      const progress = Math.min(1, Math.max(0, -rect.top / h))
      const y = progress * maxPx
      media.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reduce, maxPx])

  return { sectionRef, mediaRef }
}
