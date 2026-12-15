'use client'

import { useRef } from 'react'
import { useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

/** Parallax sutil: el fondo del hero se atrasa respecto al scroll. */
export function useHeroParallax(distancePx = 72): {
  sectionRef: React.RefObject<HTMLElement | null>
  y: MotionValue<number>
} {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : distancePx])
  return { sectionRef, y }
}
