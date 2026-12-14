'use client'

import { useVista } from '@/context/VistaContext'
import { InstitucionalLayout } from '@/layouts/InstitucionalLayout'
import { DevocionalLayout } from '@/layouts/DevocionalLayout'
import { ComunidadLayout } from '@/layouts/ComunidadLayout'

/** Cambia de layout con un crossfade corto (firma del switcher). */
export function VistaStage() {
  const { vista } = useVista()

  return (
    <div key={vista} className="vista-stage">
      {vista === 'devocional' ? (
        <DevocionalLayout />
      ) : vista === 'comunidad' ? (
        <ComunidadLayout />
      ) : (
        <InstitucionalLayout />
      )}
    </div>
  )
}
