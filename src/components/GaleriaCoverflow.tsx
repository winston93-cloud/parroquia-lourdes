'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SafeImage } from '@/components/SafeImage'
import type { FotoGaleria } from '@/data/parroquiaData'

type Props = {
  fotos: FotoGaleria[]
  onOpen: (foto: FotoGaleria) => void
  /** Auto-avance lento (ms). 0 = off. */
  autoMs?: number
  className?: string
}

function wrap(i: number, n: number) {
  return ((i % n) + n) % n
}

/**
 * Carrusel coverflow: centro grande y nítido, lados más chicos/suaves.
 * Clic abre lightbox. Flechas, dots y swipe en móvil.
 */
export function GaleriaCoverflow({
  fotos,
  onOpen,
  autoMs = 5200,
  className = '',
}: Props) {
  const reduce = useReducedMotion()
  const [center, setCenter] = useState(0)
  const [stageW, setStageW] = useState(360)
  const stageRef = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)
  const n = fotos.length

  const go = useCallback(
    (dir: number) => {
      if (n < 1) return
      setCenter((c) => wrap(c + dir, n))
    },
    [n]
  )

  useEffect(() => {
    setCenter(0)
  }, [fotos])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const measure = () => setStageW(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (reduce || autoMs <= 0 || n < 2) return
    const id = window.setInterval(() => go(1), autoMs)
    return () => window.clearInterval(id)
  }, [reduce, autoMs, n, go])

  if (n === 0) return null

  const step = Math.max(140, stageW * 0.38)
  const offsets = n === 1 ? [0] : [-2, -1, 0, 1, 2]

  return (
    <div className={`coverflow ${className}`}>
      <div
        ref={stageRef}
        className="coverflow__stage"
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
          touchX.current = null
          if (Math.abs(dx) < 42) return
          go(dx < 0 ? 1 : -1)
        }}
      >
        {offsets.map((off) => {
          const idx = wrap(center + off, n)
          const foto = fotos[idx]
          const abs = Math.abs(off)
          const isCenter = off === 0
          const scale = reduce ? (isCenter ? 1 : 0.88) : isCenter ? 1.12 : abs === 1 ? 0.88 : 0.74
          const opacity = isCenter ? 1 : abs === 1 ? 0.7 : 0.38
          const blur = reduce || isCenter ? 0 : abs === 1 ? 2.2 : 4.5

          return (
            <motion.button
              key={`${foto.id}-${off}`}
              type="button"
              className={`coverflow__card${isCenter ? ' is-center' : ''}`}
              style={{ zIndex: 10 - abs, left: '50%', top: '50%' }}
              initial={false}
              animate={{
                x: off * step,
                y: 0,
                scale,
                opacity,
                filter: `blur(${blur}px)`,
              }}
              transformTemplate={({ x, y, scale: sc }) =>
                `translate(-50%, -50%) translate(${x ?? 0}, ${y ?? 0}) scale(${sc ?? 1})`
              }
              transition={{
                type: 'spring',
                stiffness: 110,
                damping: 24,
                mass: 1,
              }}
              onClick={() => onOpen(foto)}
              aria-label={`Ver foto: ${foto.alt}`}
              aria-current={isCenter ? 'true' : undefined}
              tabIndex={isCenter ? 0 : -1}
            >
              <SafeImage src={foto.src} alt={foto.alt} width={640} height={480} />
              {foto.categoria ? <span>{foto.categoria}</span> : null}
            </motion.button>
          )
        })}
      </div>

      <div className="coverflow__controls">
        <button
          type="button"
          className="coverflow__nav"
          aria-label="Foto anterior"
          onClick={() => go(-1)}
          disabled={n < 2}
        >
          <ChevronLeft size={20} />
        </button>
        <div className="coverflow__dots" role="tablist" aria-label="Fotos de la galería">
          {fotos.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={i === center}
              aria-label={`Ir a foto ${i + 1}`}
              className={i === center ? 'is-active' : undefined}
              onClick={() => setCenter(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="coverflow__nav"
          aria-label="Foto siguiente"
          onClick={() => go(1)}
          disabled={n < 2}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}
