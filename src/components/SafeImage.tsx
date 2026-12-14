'use client'

import { useState } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  priority?: boolean
  /** Motivo circular (nicho de la Virgen). */
  motif?: boolean
}

/** Imagen con fallback elegante si falta el archivo (fotos 09–20). */
export function SafeImage({
  src,
  alt,
  className = '',
  width,
  height,
  priority,
  motif,
}: Props) {
  const [broken, setBroken] = useState(false)

  if (broken) {
    return (
      <div
        className={`img-fallback ${motif ? 'img-fallback--motif' : ''} ${className}`}
        role="img"
        aria-label={alt}
        style={width && height ? { aspectRatio: `${width}/${height}` } : undefined}
      >
        <span>Pronto</span>
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`${motif ? 'motif-mask' : ''} ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setBroken(true)}
    />
  )
}
