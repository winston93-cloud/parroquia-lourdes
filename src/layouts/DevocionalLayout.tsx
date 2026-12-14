'use client'

import { useMemo, useState } from 'react'
import {
  enlaceWhatsAppGeneral,
  enlaceWhatsAppSacramento,
  parroquia,
  type GaleriaCategoria,
} from '@/data/parroquiaData'
import { SafeImage } from '@/components/SafeImage'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/Reveal'
import { PaperGrain } from '@/components/PaperGrain'
import { MessageCircle } from 'lucide-react'

const CATS: Array<GaleriaCategoria | 'Todas'> = [
  'Todas',
  'Templo',
  'Liturgia',
  'Comunidad',
  'Virgen de Lourdes',
]

export function DevocionalLayout() {
  const { identidad, horarios, sacramentos, galeria, contacto, nav } = parroquia
  const [cat, setCat] = useState<(typeof CATS)[number]>('Todas')
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null)

  const fotos = useMemo(() => {
    const base = galeria.slice(0, 8)
    if (cat === 'Todas') return base
    return base.filter((f) => f.categoria === cat)
  }, [galeria, cat])

  return (
    <div className="dev">
      <PaperGrain />
      <header className="dev-head">
        <SafeImage
          src={identidad.logo}
          alt={identidad.nombre}
          className="dev-head__logo"
          width={120}
          height={120}
          motif
          priority
        />
        <h1 className="dev-head__title">{identidad.nombre}</h1>
        <p className="dev-head__meta">
          {identidad.diocesis} · {identidad.ciudad}, {identidad.estado}
        </p>
        <div className="dev-head__rule" aria-hidden />
        <nav className="dev-head__nav" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="dev-head__rule" aria-hidden />
      </header>

      <section id="inicio" className="dev-hero">
        <div className="dev-hero__media">
          <SafeImage
            src="/images/clean/hero-templo-fachada.jpg"
            alt="Fachada y nicho de Nuestra Señora de Lourdes"
            className="dev-hero__bg ken-burns"
            width={1400}
            height={1050}
            priority
          />
        </div>
        <div className="dev-hero__veil motion-hero-veil" aria-hidden />
        <div className="dev-hero__content motion-hero-copy">
          <p className="dev-hero__anni">{identidad.aniversario}</p>
          <h2>Nuestra Señora de Lourdes, ruega por nosotros</h2>
          <p>«{identidad.lema}»</p>
          <div className="dev-hero__actions">
            <a className="btn-primary" href="#horarios">
              Horarios
            </a>
            <a
              className="btn-ghost"
              href={enlaceWhatsAppGeneral(
                'Hola, deseo encomendar una intención de oración en la Parroquia Nuestra Señora de Lourdes.'
              )}
              target="_blank"
              rel="noreferrer"
            >
              Oración / Intenciones
            </a>
          </div>
        </div>
      </section>

      <section id="horarios" className="section-pad">
        <div className="container-narrow">
          <Reveal>
            <h2 className="dev-section-title">Tablón litúrgico</h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="dev-board glass-card">
              <table>
                <caption>Misas</caption>
                <thead>
                  <tr>
                    <th>Celebración</th>
                    <th>Días</th>
                    <th>Horas</th>
                  </tr>
                </thead>
                <tbody>
                  {horarios.misas.map((b) => (
                    <tr key={b.titulo}>
                      <td>{b.titulo}</td>
                      <td>{b.dias}</td>
                      <td>{b.horas.join(' · ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table>
                <caption>Confesiones y Hora Santa</caption>
                <tbody>
                  <tr>
                    <td>{horarios.confesiones.titulo}</td>
                    <td>{horarios.confesiones.dias}</td>
                    <td>{horarios.confesiones.horas.join(' · ')}</td>
                  </tr>
                  <tr>
                    <td>{horarios.horaSanta.titulo}</td>
                    <td>{horarios.horaSanta.dias}</td>
                    <td>{horarios.horaSanta.horas.join(' · ')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="comunidad" className="section-pad dev-advocacion">
        <div className="container-narrow dev-advocacion__inner">
          <Reveal as="figure" className="dev-advocacion__figure" variant="scale" delay={40}>
            <SafeImage
              src="/images/clean/hero-templo-fachada.jpg"
              alt="Nuestra Señora de Lourdes en el nicho y gruta del templo"
              className="dev-advocacion__photo"
              width={1400}
              height={1050}
            />
            <figcaption>Nuestra Señora de Lourdes</figcaption>
          </Reveal>
          <Reveal className="dev-advocacion__copy" delay={120}>
            <h2>Advocación mariana</h2>
            <p>
              En esta casa parroquial veneramos a la Virgen en su advocación de
              Lourdes: la Inmaculada que aparece junto a la gruta y nos invita a
              la oración, la penitencia y la caridad. Nuestra fachada guarda su
              imagen en el nicho circular; afuera, la gruta recuerda Massabielle.
            </p>
            <blockquote>
              <p>{identidad.bienvenidaParroco}</p>
              <footer>— {identidad.parroco}</footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section id="galeria" className="section-pad">
        <div className="container-narrow">
          <h2 className="dev-section-title">Retablo fotográfico</h2>
          <div className="dev-filters">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                className={cat === c ? 'is-active' : undefined}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="dev-retablo">
            {fotos.map((f) => (
              <button
                key={f.id}
                type="button"
                className="gallery-zoom"
                onClick={() => setLb({ src: f.src, alt: f.alt })}
              >
                <SafeImage src={f.src} alt={f.alt} width={400} height={500} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="sacramentos" className="section-pad dev-sac">
        <div className="container-narrow">
          <h2 className="dev-section-title">Sacramentos</h2>
          <div className="dev-sac__grid">
            {sacramentos.map((s) => (
              <article key={s.id} className="dev-card dev-card-surface lift-card">
                <h3>{s.nombre}</h3>
                <p>{s.descripcion}</p>
                <ul>
                  {s.requisitos.slice(0, 3).map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <a
                  className="btn-primary"
                  href={enlaceWhatsAppSacramento(s)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> Notaría
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="ubicacion" className="dev-foot">
        <div className="container-narrow">
          <h2>{identidad.nombreCorto}</h2>
          <p>
            {contacto.direccion}, {contacto.colonia}, C.P. {contacto.cp}
            <br />
            {contacto.ciudad}, {contacto.estado}
            <br />
            {contacto.telefono} · {contacto.horarioNotaria}
          </p>
          <div className="dev-foot__actions">
            <a className="btn-primary" href={contacto.mapsUrl} target="_blank" rel="noreferrer">
              Cómo llegar
            </a>
            <a className="btn-ghost" href={contacto.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
          <iframe
            title="Mapa"
            src={contacto.mapsEmbed}
            className="dev-foot__map"
            loading="lazy"
          />
          <p className="dev-foot__copy">
            © {new Date().getFullYear()} · {identidad.diocesis}
          </p>
        </div>
      </footer>

      {lb && <Lightbox src={lb.src} alt={lb.alt} onClose={() => setLb(null)} />}

      <style jsx>{`
        .dev-head {
          text-align: center;
          padding: 2rem var(--page-margin) 1.25rem;
        }
        .dev-head__logo {
          width: 96px;
          height: 96px;
          object-fit: cover;
          margin: 0 auto 1rem;
          border: 1px solid var(--accent);
          padding: 3px;
          background: var(--bg);
        }
        .dev-head__title {
          font-size: clamp(2.2rem, 5vw, 3.4rem);
          margin: 0;
          letter-spacing: 0.01em;
        }
        .dev-head__meta {
          color: var(--muted);
          margin: 0.35rem 0 1rem;
          font-family: var(--font-label);
          font-size: 0.82rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .dev-head__rule {
          height: 1px;
          background: var(--accent);
          opacity: 0.55;
          margin: 0.85rem auto;
          max-width: 12rem;
        }
        .dev-head__nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.35rem 1.1rem;
          font-size: 0.95rem;
        }
        .dev-head__nav a {
          color: var(--ink);
          text-decoration: none;
          min-height: var(--touch-min);
          display: inline-flex;
          align-items: center;
        }

        .dev-hero {
          position: relative;
          width: 100%;
          min-height: min(88vh, 820px);
          display: grid;
          place-items: end center;
          overflow: hidden;
        }
        .dev-hero__media {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .dev-hero__bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
        }
        .dev-hero__veil {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            color-mix(in srgb, #000 40%, transparent) 0%,
            transparent 42%,
            color-mix(in srgb, #0b1c33 78%, transparent) 100%
          );
        }
        .dev-hero__content {
          position: relative;
          z-index: 1;
          text-align: center;
          color: #faf7f2;
          padding: 3.5rem var(--page-margin) 4rem;
          max-width: 52rem;
          width: 100%;
        }
        .dev-hero__anni {
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-size: 0.78rem;
          font-family: var(--font-label);
          color: var(--accent);
          margin: 0 0 0.85rem;
        }
        .dev-hero h2 {
          font-size: clamp(2.2rem, 5.5vw, 4rem);
          margin: 0 0 0.85rem;
          color: inherit;
        }
        .dev-hero__content > p {
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          margin: 0;
        }
        .dev-hero__actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 1.75rem;
        }
        .dev-hero .btn-ghost {
          border-color: color-mix(in srgb, #faf7f2 45%, transparent);
          color: #faf7f2;
        }

        .dev-section-title {
          text-align: center;
          font-size: clamp(2rem, 3.5vw, 2.9rem);
          margin: 0 0 1.75rem;
        }
        .dev-board {
          display: grid;
          gap: 0;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          padding: clamp(1.25rem, 3vw, 2rem);
          border-radius: 1rem;
          border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
          box-shadow:
            0 1px 2px color-mix(in srgb, #1b365d 6%, transparent),
            0 18px 40px color-mix(in srgb, #c59b27 14%, transparent);
        }
        .dev-board table {
          width: 100%;
          border-collapse: collapse;
          font-size: clamp(1.05rem, 1.4vw, 1.2rem);
          background: transparent;
          border: 0;
        }
        .dev-board table + table {
          margin-top: 1.5rem;
          padding-top: 0.5rem;
        }
        .dev-board caption {
          font-family: var(--font-display);
          font-size: clamp(1.55rem, 2.6vw, 2rem);
          padding: 0.85rem 1rem;
          text-align: left;
          background: linear-gradient(135deg, #1b365d 0%, #2a4f82 70%, #8a7020 160%);
          color: var(--field-ink);
          border: 1px solid color-mix(in srgb, var(--accent) 60%, transparent);
          caption-side: top;
          border-radius: 0.5rem;
          margin-bottom: 0.35rem;
        }
        .dev-board th,
        .dev-board td {
          padding: 1.15rem 0.85rem;
          border-bottom: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          text-align: left;
          vertical-align: top;
          line-height: 1.5;
        }
        .dev-board td:last-child {
          font-family: var(--font-label);
          font-variant-numeric: tabular-nums;
          letter-spacing: 0.02em;
        }
        .dev-board tr:last-child td {
          border-bottom: 0;
        }
        .dev-board th {
          font-size: 0.72rem;
          font-family: var(--font-label);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
          background: transparent;
          font-weight: 500;
        }

        .dev-advocacion {
          background: color-mix(in srgb, var(--surface) 70%, transparent);
        }
        .dev-advocacion__inner {
          display: grid;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 900px) {
          .dev-advocacion__inner {
            grid-template-columns: 1.05fr 0.95fr;
            gap: 3.5rem;
            text-align: left;
          }
        }
        .dev-advocacion__figure {
          margin: 0;
          width: 100%;
        }
        .dev-advocacion__photo {
          width: 100%;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          object-position: center 30%;
          border-radius: 1rem;
          border: 1px solid color-mix(in srgb, var(--accent) 50%, transparent);
          padding: 0;
          background: transparent;
          display: block;
          box-shadow:
            0 1px 2px color-mix(in srgb, #1b365d 8%, transparent),
            0 20px 44px color-mix(in srgb, #c59b27 16%, transparent);
          transition: transform 420ms ease-out, box-shadow 420ms ease-out;
        }
        .dev-advocacion__figure:hover .dev-advocacion__photo {
          transform: translateY(-4px) scale(1.015);
          box-shadow:
            0 8px 20px color-mix(in srgb, #1b365d 10%, transparent),
            0 28px 56px color-mix(in srgb, #c59b27 22%, transparent);
        }
        .dev-advocacion__figure figcaption {
          margin-top: 0.85rem;
          font-family: var(--font-label);
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .dev-advocacion__copy {
          padding: clamp(1.25rem, 3vw, 2rem);
          max-width: 38rem;
          text-align: left;
          border-radius: 1rem;
          border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
          background: color-mix(in srgb, #fffdf8 85%, transparent);
          backdrop-filter: blur(10px);
          box-shadow: 0 14px 36px color-mix(in srgb, #c59b27 10%, transparent);
        }
        .dev-advocacion__copy h2 {
          margin-top: 0;
          font-size: clamp(2.1rem, 3.5vw, 3rem);
        }
        .dev-advocacion__copy > p {
          font-size: 1.08rem;
          line-height: 1.7;
        }
        .dev-advocacion__copy blockquote {
          margin: 1.75rem 0 0;
          padding: 1rem 0 0 1.15rem;
          border-left: 1px solid var(--accent);
          font-style: italic;
          font-size: 1.08rem;
        }
        .dev-advocacion__copy blockquote footer {
          margin-top: 0.85rem;
          font-style: normal;
          color: var(--muted);
          font-size: 0.95rem;
          font-family: var(--font-label);
          letter-spacing: 0.04em;
        }

        .dev-filters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.4rem;
          margin-bottom: 1.25rem;
        }
        .dev-filters button {
          min-height: var(--touch-min);
          padding: 0.4rem 0.95rem;
          border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
          background: transparent;
          color: var(--ink);
          border-radius: 999px;
          cursor: pointer;
          font: inherit;
          font-size: 0.85rem;
          font-family: var(--font-label);
          letter-spacing: 0.04em;
        }
        .dev-filters button.is-active {
          background: var(--field);
          color: var(--field-ink);
          border-color: var(--field);
        }
        .dev-retablo {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.65rem;
        }
        @media (min-width: 800px) {
          .dev-retablo {
            grid-template-columns: repeat(4, 1fr);
            gap: 0.85rem;
          }
        }
        .dev-retablo button {
          border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
          padding: 4px;
          background: var(--surface);
          cursor: zoom-in;
          overflow: hidden;
          border-radius: 0.65rem;
          transition:
            transform 420ms ease-out,
            box-shadow 420ms ease-out;
          box-shadow: 0 8px 22px color-mix(in srgb, #1b365d 8%, transparent);
        }
        .dev-retablo button:hover {
          transform: translateY(-4px) scale(1.015);
          box-shadow:
            0 12px 28px color-mix(in srgb, #1b365d 10%, transparent),
            0 0 24px color-mix(in srgb, #c59b27 16%, transparent);
        }
        .dev-retablo img,
        .dev-retablo :global(.img-fallback) {
          width: 100%;
          aspect-ratio: 4/5;
          object-fit: cover;
          display: block;
        }

        .dev-sac {
          background: transparent;
        }
        .dev-sac__grid {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 700px) {
          .dev-sac__grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.15rem;
          }
        }
        @media (min-width: 1024px) {
          .dev-sac__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .dev-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-radius: 0.85rem;
        }
        .dev-card h3 {
          margin: 0;
          font-size: 1.45rem;
        }
        .dev-card ul {
          margin: 0;
          padding-left: 1.1rem;
          color: var(--muted);
          flex: 1;
        }
        .dev-card .btn-primary {
          align-self: flex-start;
        }

        .dev-foot {
          background: var(--field);
          color: var(--field-ink);
          padding: 3rem var(--page-margin) 2rem;
          text-align: center;
        }
        .dev-foot h2 {
          color: inherit;
          margin: 0 0 0.75rem;
        }
        .dev-foot__actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin: 1.25rem 0 1.5rem;
        }
        .dev-foot .btn-ghost {
          border-color: color-mix(in srgb, #faf7f2 40%, transparent);
          color: #faf7f2;
        }
        .dev-foot__map {
          width: 100%;
          min-height: 260px;
          border: 1px solid var(--accent);
        }
        .dev-foot__copy {
          margin: 1.5rem 0 0;
          opacity: 0.7;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  )
}
