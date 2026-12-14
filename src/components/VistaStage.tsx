'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useVista } from '@/context/VistaContext'
import { InstitucionalLayout } from '@/layouts/InstitucionalLayout'
import { DevocionalLayout } from '@/layouts/DevocionalLayout'
import { ComunidadLayout } from '@/layouts/ComunidadLayout'

/** Cortina / crossfade 400ms entre las 3 atmósferas. */
export function VistaStage() {
  const { vista } = useVista()
  const reduce = useReducedMotion()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={vista}
        className="vista-stage"
        initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={reduce ? undefined : { opacity: 0, y: -12, filter: 'blur(4px)' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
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
