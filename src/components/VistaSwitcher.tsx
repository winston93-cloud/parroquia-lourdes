'use client'

import { useVista, VISTAS } from '@/context/VistaContext'

/** Barra fija discreta — prototype switcher de las 3 vistas. */
export function VistaSwitcher() {
  const { vista, setVista } = useVista()

  return (
    <div
      className="vista-switcher"
      role="group"
      aria-label="Cambiar vista del portal"
    >
      <span className="vista-switcher__label">Vista</span>
      <div className="vista-switcher__pills">
        {VISTAS.map((v) => (
          <button
            key={v.id}
            type="button"
            className={
              vista === v.id
                ? 'vista-switcher__btn is-active'
                : 'vista-switcher__btn'
            }
            onClick={() => setVista(v.id)}
            aria-pressed={vista === v.id}
          >
            <span className="vista-switcher__num" aria-hidden>
              {v.corta}
            </span>
            <span className="vista-switcher__name">{v.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
