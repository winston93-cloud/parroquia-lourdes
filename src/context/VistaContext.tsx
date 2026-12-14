'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type VistaId = 'institucional' | 'devocional' | 'comunidad'

export const VISTAS: { id: VistaId; label: string; corta: string }[] = [
  { id: 'institucional', label: 'Institucional', corta: '1' },
  { id: 'devocional', label: 'Devocional', corta: '2' },
  { id: 'comunidad', label: 'Comunidad Viva', corta: '3' },
]

const STORAGE_KEY = 'lourdes-vista-layout'
const DEFAULT: VistaId = 'institucional'

function esVista(v: string | null | undefined): v is VistaId {
  return v === 'institucional' || v === 'devocional' || v === 'comunidad'
}

type VistaCtx = {
  vista: VistaId
  setVista: (v: VistaId) => void
}

const Ctx = createContext<VistaCtx | null>(null)

export function VistaProvider({ children }: { children: ReactNode }) {
  const [vista, setVistaState] = useState<VistaId>(DEFAULT)
  const [listo, setListo] = useState(false)

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('vista')
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (esVista(q)) setVistaState(q)
      else if (esVista(saved)) setVistaState(saved)
    } catch {
      /* ignore */
    }
    setListo(true)
  }, [])

  const setVista = useCallback((v: VistaId) => {
    setVistaState(v)
    try {
      window.localStorage.setItem(STORAGE_KEY, v)
      const url = new URL(window.location.href)
      url.searchParams.set('vista', v)
      window.history.replaceState({}, '', url.toString())
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo(() => ({ vista, setVista }), [vista, setVista])

  return (
    <Ctx.Provider value={value}>
      <div data-vista={vista} data-vista-ready={listo ? '1' : '0'}>
        {children}
      </div>
    </Ctx.Provider>
  )
}

export function useVista(): VistaCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useVista debe usarse dentro de VistaProvider')
  return ctx
}
