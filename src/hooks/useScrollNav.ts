'use client'

import { useEffect, useState } from 'react'

/** Navbar compacto tras 50px + sección activa (scroll spy). */
export function useScrollNav(sectionIds: string[]) {
  const [compact, setCompact] = useState(false)
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]
    if (!els.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [sectionIds])

  return { compact, active }
}
