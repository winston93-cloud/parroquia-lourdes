'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
}

/** Título editorial: emerge desde abajo detrás de una máscara. */
export function TextReveal({
  children,
  className = '',
  as: Tag = 'h1',
  delay = 0,
}: Props) {
  const reduce = useReducedMotion()

  if (reduce) {
    const Static = Tag
    return <Static className={className}>{children}</Static>
  }

  return (
    <Tag className={`text-reveal ${className}`}>
      <motion.span
        className="text-reveal__inner"
        initial={{ y: '110%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.span>
    </Tag>
  )
}
