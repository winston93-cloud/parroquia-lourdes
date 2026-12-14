'use client'

import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { useVista, VISTAS } from '@/context/VistaContext'

/** Switcher con píldora compartida (spring). */
export function VistaSwitcher() {
  const { vista, setVista } = useVista()
  const reduce = useReducedMotion()

  return (
    <LayoutGroup id="vista-switch">
      <div
        className="vista-switcher"
        role="group"
        aria-label="Cambiar vista del portal"
      >
        <span className="vista-switcher__label">Vista</span>
        <div className="vista-switcher__pills">
          {VISTAS.map((v) => {
            const active = vista === v.id
            return (
              <button
                key={v.id}
                type="button"
                className={
                  active ? 'vista-switcher__btn is-active' : 'vista-switcher__btn'
                }
                onClick={() => setVista(v.id)}
                aria-pressed={active}
              >
                {active && !reduce ? (
                  <motion.span
                    layoutId="vista-pill"
                    className="vista-switcher__pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="vista-switcher__num" aria-hidden>
                  {v.corta}
                </span>
                <span className="vista-switcher__name">{v.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </LayoutGroup>
  )
}
