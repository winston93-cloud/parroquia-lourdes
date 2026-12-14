'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  /** Retraso en ms dentro del stagger de la sección. */
  delay?: number
  /** rise | fade | scale | mask */
  as?: 'div' | 'section' | 'article' | 'figure' | 'li' | 'header'
  variant?: 'rise' | 'fade' | 'scale' | 'mask'
}

/**
 * Entrada al scroll (una vez). Sin JS / reduced-motion: el contenido ya es visible.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  variant = 'rise',
}: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setOn(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const style = {
    '--reveal-delay': `${delay}ms`,
  } as CSSProperties

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal reveal--${variant} ${on ? 'is-in' : ''} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
