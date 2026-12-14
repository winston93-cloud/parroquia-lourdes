'use client'

import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react'

type Props = {
  children: ReactNode
  className?: string
  /** Color del resplandor (CSS). */
  glow?: string
  as?: 'article' | 'div' | 'button'
}

/** Resplandor que sigue el cursor (Stripe / Linear). */
export function SpotlightCard({
  children,
  className = '',
  glow = 'rgba(197, 155, 39, 0.28)',
  as: Tag = 'article',
}: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const [on, setOn] = useState(false)

  const move = useCallback((e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    })
  }, [])

  const style = {
    '--spot-x': `${pos.x}%`,
    '--spot-y': `${pos.y}%`,
    '--spot-glow': glow,
  } as CSSProperties

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`spotlight-card ${on ? 'is-hot' : ''} ${className}`}
      style={style}
      onMouseMove={move}
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
    >
      <span className="spotlight-card__glow" aria-hidden />
      <div className="spotlight-card__body">{children}</div>
    </Tag>
  )
}
