'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useVista } from '@/context/VistaContext'
import { InstitucionalLayout } from '@/layouts/InstitucionalLayout'
import { DevocionalLayout } from '@/layouts/DevocionalLayout'
import { ComunidadLayout } from '@/layouts/ComunidadLayout'

/** Crossfade suave entre las 3 atmósferas. */
export function VistaStage() {
  const { vista } = useVista()
  const reduce = useReducedMotion()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={vista}
        className="vista-stage"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -12 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {vista === 'devocional' ? (
          <DevocionalLayout />
        ) : vista === 'comunidad' ? (
          <ComunidadLayout />
        ) : (
          <InstitucionalLayout />
        )}
      </motion.div>
    </AnimatePresence>
  )
}
