'use client'

import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import type { SacramentoNota, SacramentoSeccion } from '@/data/parroquiaData'

type Props = {
  open: boolean
  title: string
  description?: string
  /** Encabezado de la lista principal (p. ej. “Para separar”). */
  listTitle?: string
  items?: string[]
  secciones?: SacramentoSeccion[]
  notas?: SacramentoNota[]
  ctaHref?: string
  ctaLabel?: string
  onClose: () => void
  tone?: 'inst' | 'dev' | 'com'
}

/** Panel modal genérico (sacramentos / más info) — portal a body. */
export function InfoModal({
  open,
  title,
  description,
  listTitle = 'Para separar',
  items,
  secciones,
  notas,
  ctaHref,
  ctaLabel = 'Continuar',
  onClose,
  tone = 'inst',
}: Props) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  const tieneLista = !!items && items.length > 0

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className={`info-modal info-modal--${tone}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
          onClick={onClose}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="info-modal__panel"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="info-modal__close"
              onClick={onClose}
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
            <p className="info-modal__eyebrow">Requisitos oficiales</p>
            <h2 id="info-modal-title">{title}</h2>
            {description ? <p className="info-modal__desc">{description}</p> : null}

            {tieneLista ? (
              <section className="info-modal__block">
                <h3>{listTitle}</h3>
                <ol className="info-modal__list">
                  {items!.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            ) : null}

            {secciones?.map((sec) => (
              <section key={sec.titulo} className="info-modal__block">
                <h3>{sec.titulo}</h3>
                <ul className="info-modal__list info-modal__list--plain">
                  {sec.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}

            {notas && notas.length > 0 ? (
              <div className="info-modal__notas">
                {notas.map((n) => (
                  <p
                    key={n.texto}
                    className={
                      n.destacada ? 'info-modal__nota info-modal__nota--hot' : 'info-modal__nota'
                    }
                  >
                    {n.texto}
                  </p>
                ))}
              </div>
            ) : null}

            {ctaHref ? (
              <a
                className="btn-primary info-modal__cta"
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
              >
                {ctaLabel}
              </a>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  )
}
