/** Grano de papel casi invisible — quita lo “plástico” digital. */
export function PaperGrain() {
  return (
    <div className="paper-grain" aria-hidden>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id="lourdes-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#lourdes-grain)" />
      </svg>
    </div>
  )
}
