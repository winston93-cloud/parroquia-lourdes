'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HERO_SLIDES } from '@/data/heroSlides'

type Props = {
  className?: string
  /** Clase aplicada a cada imagen (object-fit, etc.). */
  imgClassName?: string
  /** Pausa nítida en cada foto (ms). */
  holdMs?: number
  /** Duración del crossfade + blur (ms). */
  fadeMs?: number
}

/**
 * Hero a sangre: rota 3 fotos con crossfade lento, blur intermedio
 * y pico de nitidez al estabilizar.
 */
export function HeroRotator({
  className = '',
  imgClassName = '',
  holdMs = 6800,
  fadeMs = 4500,
}: Props) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const slides = HERO_SLIDES

  useEffect(() => {
    if (reduce || slides.length < 2) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, holdMs + fadeMs)
    return () => window.clearInterval(id)
  }, [reduce, slides.length, holdMs, fadeMs])

  const slide = slides[index]
  const position = slide.objectPosition

  if (reduce) {
    return (
      <div className={`hero-rotator ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slides[0].src}
          alt={slides[0].alt}
          className={`hero-rotator__img ${imgClassName}`}
          style={{ objectPosition: slides[0].objectPosition }}
          width={1400}
          height={1050}
          decoding="async"
        />
      </div>
    )
  }

  const sec = fadeMs / 1000

  return (
    <div className={`hero-rotator ${className}`} aria-hidden>
      <AnimatePresence initial={false} mode="sync">
        <motion.img
          key={slide.src}
          src={slide.src}
          alt=""
          width={1400}
          height={1050}
          decoding="async"
          className={`hero-rotator__img ${imgClassName}`}
          style={{ objectPosition: position }}
          initial={{ opacity: 0, filter: 'blur(14px)', scale: 1.02 }}
          animate={{
            opacity: 1,
            filter: 'blur(0px)',
            scale: 1,
            transition: {
              duration: sec,
              ease: [0.22, 1, 0.36, 1],
              filter: { duration: sec * 0.85, ease: [0.33, 1, 0.68, 1] },
            },
          }}
          exit={{
            opacity: 0,
            filter: 'blur(10px)',
            scale: 1.01,
            transition: {
              duration: sec * 0.9,
              ease: [0.4, 0, 0.2, 1],
            },
          }}
        />
      </AnimatePresence>
    </div>
  )
}
