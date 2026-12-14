'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  enlaceWhatsAppGeneral,
  enlaceWhatsAppSacramento,
  parroquia,
} from '@/data/parroquiaData'
import { calcularProximaMisa } from '@/lib/proximaMisa'
import { SafeImage } from '@/components/SafeImage'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/Reveal'
import {
  Baby,
  Church,
  HeartHandshake,
  MapPinned,
  MessageCircle,
  Music2,
  Sparkles,
  Users,
  UsersRound,
} from 'lucide-react'

const ICONS = {
  child: Baby,
  youth: Sparkles,
  family: UsersRound,
  heart: HeartHandshake,
  music: Music2,
  rosary: Users,
} as const

export function ComunidadLayout() {
  const { identidad, sacramentos, pastorales, galeria, contacto, nav } = parroquia
  const [proxima, setProxima] = useState(() => calcularProximaMisa())
  const [filtro, setFiltro] = useState<string>('todos')
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null)

  useEffect(() => {
    const tick = () => setProxima(calcularProximaMisa())
    tick()
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [])

  const sacFiltrados = useMemo(() => {
    if (filtro === 'todos') return sacramentos
    return sacramentos.filter((s) => s.id === filtro)
  }, [filtro, sacramentos])

  const mosaico = galeria.slice(0, 8)

  return (
    <div className="com">
      <header className="com-nav">
        <a href="#inicio" className="com-nav__brand">
          <SafeImage
            src={identidad.logo}
            alt=""
            width={40}
            height={40}
            motif
            className="com-nav__logo"
            priority
          />
          <span>{identidad.nombreCorto}</span>
        </a>
        <nav aria-label="Principal">
          {nav.slice(0, 5).map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a
          className="btn-primary com-nav__wa"
          href={enlaceWhatsAppGeneral()}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
      </header>

      <section id="inicio" className="com-bento section-pad">
        <article className="com-bento__welcome motion-hero-copy">
          <p className="com-kicker">{identidad.aniversario}</p>
          <h1>Fe que se vive en comunidad</h1>
          <p>{identidad.lema}</p>
          <p className="com-bento__lead">{identidad.bienvenidaParroco}</p>
          <a className="btn-primary" href="#horarios">
            Ver horarios
          </a>
        </article>

        <article id="horarios" className="com-bento__next motion-pulse-once">
          <div className="com-bento__next-icon" aria-hidden>
            <Church size={34} strokeWidth={1.75} />
          </div>
          <p className="com-kicker com-bento__live">
            <span
              className={`live-dot${proxima.esHoy ? ' live-dot--hoy' : ''}`}
              aria-hidden
            />
            {proxima.esHoy
              ? 'Siguiente celebración hoy'
              : 'Próxima celebración'}
          </p>
          <h2>{proxima.etiqueta}</h2>
          <p className="com-bento__when">{proxima.cuando}</p>
          <p className="com-bento__hora">{proxima.hora} hrs</p>
          <p className="com-bento__hint">
            Hora de Ciudad Madero · se actualiza sola
          </p>
          <a className="com-bento__cta" href="#ubicacion">
            Cómo llegar
          </a>
        </article>

        <div className="com-bento__mosaic">
          {mosaico.slice(0, 3).map((f, i) => (
            <Reveal key={f.id} delay={i * 90} variant="scale">
              <SafeImage
                src={f.src}
                alt={f.alt}
                width={400}
                height={400}
                className="com-bento__shot"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="comunidad" className="section-pad com-groups">
        <div className="container-narrow">
          <Reveal>
            <h2>Grupos y pastorales</h2>
          </Reveal>
          <div className="com-groups__grid">
            {pastorales.map((p, i) => {
              const Icon = ICONS[p.icono]
              return (
                <Reveal
                  key={p.id}
                  as="article"
                  className="com-card"
                  delay={i * 70}
                >
                  <span className="com-card__icon" aria-hidden>
                    <Icon size={26} strokeWidth={1.85} />
                  </span>
                  <h3>{p.nombre}</h3>
                  <p>{p.descripcion}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="sacramentos" className="section-pad">
        <div className="container-narrow">
          <h2>Sacramentos</h2>
          <div className="com-filters">
            <button
              type="button"
              className={filtro === 'todos' ? 'is-active' : undefined}
              onClick={() => setFiltro('todos')}
            >
              Todos
            </button>
            {sacramentos.map((s) => (
              <button
                key={s.id}
                type="button"
                className={filtro === s.id ? 'is-active' : undefined}
                onClick={() => setFiltro(s.id)}
              >
                {s.nombre}
              </button>
            ))}
          </div>
          <div className="com-sac-grid">
            {sacFiltrados.map((s) => (
              <article key={s.id} className="com-card com-card--sac">
                <h3>{s.nombre}</h3>
                <p>{s.descripcion}</p>
                <a
                  className="btn-primary"
                  href={enlaceWhatsAppSacramento(s)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> Consultar ahora
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="section-pad com-feed">
        <div className="container-narrow">
          <h2>Vida en fotos</h2>
          <div className="com-masonry">
            {mosaico.map((f, i) => (
              <Reveal
                key={f.id}
                delay={i * 55}
                variant="scale"
                className={
                  i % 5 === 0 ? 'is-tall' : i % 3 === 0 ? 'is-wide' : undefined
                }
              >
                <button
                  type="button"
                  className={`gallery-zoom${
                    i % 5 === 0 ? ' is-tall' : i % 3 === 0 ? ' is-wide' : ''
                  }`}
                  onClick={() => setLb({ src: f.src, alt: f.alt })}
                >
                  <SafeImage src={f.src} alt={f.alt} width={480} height={600} />
                  <span>{f.categoria}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="ubicacion" className="section-pad">
        <div className="container-narrow com-map-card">
          <div>
            <h2>Encuéntranos</h2>
            <p>
              {contacto.direccion}, {contacto.colonia}
              <br />
              C.P. {contacto.cp} · {contacto.ciudad}
            </p>
            <p>{contacto.telefono}</p>
            <a
              className="btn-primary"
              href={contacto.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPinned size={18} /> Cómo llegar (Google Maps)
            </a>
          </div>
          <iframe
            title="Mapa parroquia"
            src={contacto.mapsEmbed}
            loading="lazy"
          />
        </div>
      </section>

      <footer className="com-foot">
        <p>
          {identidad.nombre} · {identidad.diocesis}
        </p>
        <a href={contacto.facebook} target="_blank" rel="noreferrer">
          Síguenos en Facebook
        </a>
      </footer>

      {lb && <Lightbox src={lb.src} alt={lb.alt} onClose={() => setLb(null)} />}

      <style jsx>{`
        .com-nav {
          position: sticky;
          top: 0.75rem;
          z-index: 40;
          margin: 0.75rem var(--page-margin) 0;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.4rem 0.5rem 0.4rem 0.75rem;
          background: color-mix(in srgb, #fff 70%, transparent);
          border-radius: 999px;
          border: 1px solid color-mix(in srgb, var(--ink) 10%, transparent);
          backdrop-filter: blur(14px) saturate(1.1);
          -webkit-backdrop-filter: blur(14px) saturate(1.1);
          box-shadow: none;
        }
        .com-nav__brand {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          color: inherit;
          font-weight: 700;
          font-family: var(--font-display);
          min-width: 0;
        }
        .com-nav__logo {
          width: 36px;
          height: 36px;
          object-fit: cover;
        }
        .com-nav nav {
          display: none;
          gap: 0.85rem;
          margin-left: auto;
          font-size: 0.9rem;
        }
        .com-nav nav a {
          color: var(--ink);
          text-decoration: none;
        }
        .com-nav__wa {
          margin-left: auto;
          font-size: 0.88rem;
          background: var(--sky);
        }
        @media (min-width: 960px) {
          .com-nav nav {
            display: flex;
          }
          .com-nav__wa {
            margin-left: 0;
          }
        }

        .com-kicker {
          margin: 0 0 0.4rem;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 500;
          font-family: var(--font-label);
        }

        .com-bento {
          display: grid;
          gap: 1.25rem;
        }
        @media (min-width: 900px) {
          .com-bento {
            grid-template-columns: 1.2fr 1fr;
            grid-template-rows: auto auto;
            gap: 1.5rem;
          }
          .com-bento__welcome {
            grid-row: 1 / span 2;
          }
        }
        .com-bento__welcome,
        .com-bento__next {
          border-radius: 0;
          padding: clamp(1.5rem, 3vw, 2.4rem) 0;
        }
        .com-bento__welcome {
          border-bottom: 1px solid var(--line);
          padding-right: clamp(0rem, 2vw, 1.5rem);
        }
        @media (min-width: 900px) {
          .com-bento__welcome {
            border-bottom: 0;
            border-right: 1px solid var(--line);
            padding-right: 2rem;
          }
        }
        .com-bento__welcome h1 {
          font-size: clamp(2.4rem, 5.5vw, 4rem);
          margin: 0 0 0.5rem;
          letter-spacing: -0.03em;
        }
        .com-bento__lead {
          color: var(--muted);
          line-height: 1.6;
          margin: 0.75rem 0 1.25rem;
          max-width: 36rem;
        }

        .com-bento__next {
          background: var(--field);
          color: #fff;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
          border: 0;
          padding: clamp(1.5rem, 3vw, 2rem);
        }
        .com-bento__next-icon {
          position: absolute;
          right: 1.1rem;
          top: 1.1rem;
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 0;
          display: grid;
          place-items: center;
          background: transparent;
          border: 1px solid color-mix(in srgb, #fff 35%, transparent);
          color: #fff;
        }
        .com-bento__next .com-kicker {
          color: color-mix(in srgb, #fff 78%, transparent);
          font-size: 0.78rem;
        }
        .com-bento__live {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
        }
        .com-bento__live .live-dot {
          color: #fbbf24;
        }
        .com-bento__live .live-dot--hoy {
          color: #34d399;
        }
        .com-bento__next h2 {
          color: inherit;
          font-size: clamp(1.9rem, 3.4vw, 2.55rem);
          margin: 0;
          max-width: 16ch;
        }
        .com-bento__when {
          font-size: clamp(1.15rem, 2vw, 1.35rem);
          font-weight: 500;
          margin: 0.65rem 0 0.15rem;
          font-family: var(--font-label);
          letter-spacing: 0.04em;
        }
        .com-bento__hora {
          margin: 0;
          font-size: clamp(2.6rem, 6vw, 3.6rem);
          font-weight: 500;
          font-family: var(--font-label);
          letter-spacing: 0.02em;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .com-bento__hint {
          opacity: 0.85;
          font-size: 0.88rem;
          margin: 0.75rem 0 1rem;
        }
        .com-bento__cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: var(--touch-min);
          padding: 0.65rem 1.15rem;
          border-radius: 999px;
          background: #fff;
          color: #0369a1;
          font-weight: 700;
          text-decoration: none;
          width: fit-content;
        }

        .com-bento__mosaic {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.65rem;
        }
        @media (min-width: 900px) {
          .com-bento__mosaic {
            grid-column: 2;
          }
        }
        .com-bento__shot {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border-radius: 0;
        }

        .com-groups {
          background: transparent;
          border-top: 1px solid var(--line);
        }
        .com-groups h2,
        #sacramentos h2,
        .com-feed h2,
        #ubicacion h2 {
          font-size: clamp(2rem, 3.5vw, 3rem);
          margin: 0 0 1.5rem;
        }
        .com-groups__grid,
        .com-sac-grid {
          display: grid;
          gap: 0;
          border-top: 1px solid var(--line);
        }
        @media (min-width: 700px) {
          .com-groups__grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .com-sac-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .com-card {
          border-radius: 0;
          padding: 1.5rem 0;
          min-height: 100%;
          border-bottom: 1px solid var(--line);
          background: transparent;
        }
        @media (min-width: 700px) {
          .com-groups__grid .com-card {
            padding: 1.75rem 1.5rem 1.75rem 0;
            border-right: 1px solid var(--line);
            border-bottom: 0;
          }
          .com-groups__grid .com-card:nth-child(3n) {
            padding-right: 0;
            border-right: 0;
          }
          .com-groups__grid .com-card:not(:nth-child(3n + 1)) {
            padding-left: 1.5rem;
          }
          .com-sac-grid .com-card {
            padding: 1.75rem 1.5rem 1.75rem 0;
            border-right: 1px solid var(--line);
            border-bottom: 1px solid var(--line);
          }
          .com-sac-grid .com-card:nth-child(2n) {
            padding-right: 0;
            padding-left: 1.5rem;
            border-right: 0;
          }
        }
        .com-card__icon {
          display: none;
        }
        .com-card h3 {
          margin: 0 0 0.45rem;
          font-size: 1.25rem;
        }
        .com-card p {
          margin: 0;
          color: var(--muted);
          font-size: 0.98rem;
          line-height: 1.45;
        }
        .com-card--sac {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .com-card--sac .btn-primary {
          align-self: flex-start;
          background: var(--accent);
        }

        .com-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1rem;
        }
        .com-filters button {
          min-height: var(--touch-min);
          padding: 0.4rem 0.95rem;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: transparent;
          color: var(--ink);
          cursor: pointer;
          font: inherit;
          font-size: 0.82rem;
          font-family: var(--font-label);
          letter-spacing: 0.04em;
        }
        .com-filters button.is-active {
          background: var(--field);
          color: #fff;
          border-color: var(--field);
          font-weight: 500;
        }

        .com-feed {
          background: transparent;
        }
        .com-masonry {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          grid-auto-flow: dense;
        }
        @media (min-width: 800px) {
          .com-masonry {
            grid-template-columns: repeat(4, 1fr);
            gap: 0.9rem;
          }
        }
        .com-masonry :global(.reveal) {
          min-width: 0;
        }
        .com-masonry :global(.reveal.is-tall) {
          grid-row: span 2;
        }
        @media (min-width: 800px) {
          .com-masonry :global(.reveal.is-wide) {
            grid-column: span 2;
          }
        }
        .com-masonry button {
          position: relative;
          border: 0;
          padding: 0;
          background: transparent;
          cursor: zoom-in;
          border-radius: 0;
          overflow: hidden;
          width: 100%;
          height: 100%;
          aspect-ratio: 1;
          box-shadow: none;
          display: block;
          transition: opacity 220ms ease;
        }
        .com-masonry button:hover {
          opacity: 0.92;
        }
        .com-masonry button.is-tall {
          aspect-ratio: auto;
          min-height: 100%;
        }
        @media (min-width: 800px) {
          .com-masonry button.is-wide {
            aspect-ratio: 16 / 10;
          }
        }
        .com-masonry img,
        .com-masonry :global(.img-fallback) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .com-masonry span {
          position: absolute;
          left: 0.65rem;
          bottom: 0.65rem;
          background: color-mix(in srgb, #0c4a6e 75%, transparent);
          color: #fff;
          font-size: 0.72rem;
          padding: 0.3rem 0.6rem;
          border-radius: 999px;
        }

        .com-map-card {
          display: grid;
          gap: 1.75rem;
          border-radius: 0;
          padding: 0;
          border-top: 1px solid var(--line);
          padding-top: 2rem;
        }
        @media (min-width: 800px) {
          .com-map-card {
            grid-template-columns: 0.9fr 1.1fr;
            align-items: center;
            gap: 2.5rem;
          }
        }
        .com-map-card iframe {
          width: 100%;
          min-height: 260px;
          border: 1px solid var(--line);
          border-radius: 0;
        }
        .com-foot {
          padding: 2rem var(--page-margin);
          text-align: center;
          color: var(--muted);
          font-size: 0.92rem;
        }
        .com-foot a {
          color: var(--sky);
        }
      `}</style>
    </div>
  )
}
