'use client'

import { useVista } from '@/context/VistaContext'
import { InstitucionalLayout } from '@/layouts/InstitucionalLayout'
import { DevocionalLayout } from '@/layouts/DevocionalLayout'
import { ComunidadLayout } from '@/layouts/ComunidadLayout'

export default function HomePage() {
  const { vista } = useVista()

  if (vista === 'devocional') return <DevocionalLayout />
  if (vista === 'comunidad') return <ComunidadLayout />
  return <InstitucionalLayout />
}
