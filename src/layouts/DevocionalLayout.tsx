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
        <SafeImage
          src="/images/hero-templo.jpeg"
          alt="Templo y altar de Nuestra Señora de Lourdes"
          className="dev-hero__bg"
          width={1600}
          height={1000}
          priority
        />
        <div className="dev-hero__veil" />
        <div className="dev-hero__content">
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
          <h2 className="dev-section-title">Tablón litúrgico</h2>
          <div className="dev-board">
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
        </div>
      </section>

      <section id="comunidad" className="section-pad dev-advocacion">
        <div className="container-narrow dev-advocacion__grid">
          <SafeImage
            src="/images/hero-exterior.jpeg"
            alt="Gruta de Lourdes junto al templo"
            className="dev-advocacion__photo"
            width={640}
            height={800}
          />
          <div className="dev-advocacion__frame">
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
          </div>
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
              <article key={s.id} className="dev-card">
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
          width: 110px;
          height: 110px;
          object-fit: cover;
          margin: 0 auto 1rem;
          border: 2px solid var(--accent);
          padding: 4px;
          background: var(--bg);
        }
        .dev-head__title {
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          margin: 0;
        }
        .dev-head__meta {
          color: var(--muted);
          margin: 0.35rem 0 1rem;
        }
        .dev-head__rule {
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--accent),
            transparent
          );
          margin: 0.85rem auto;
          max-width: 42rem;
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
          min-height: min(78vh, 720px);
          display: grid;
          place-items: end center;
          overflow: hidden;
        }
        .dev-hero__bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .dev-hero__veil {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            color-mix(in srgb, #1b365d 35%, transparent),
            color-mix(in srgb, #1b365d 82%, transparent)
          );
        }
        .dev-hero__content {
          position: relative;
          z-index: 1;
          text-align: center;
          color: #faf7f2;
          padding: 3rem var(--page-margin) 3.5rem;
          max-width: 48rem;
        }
        .dev-hero__anni {
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-size: 0.8rem;
          color: var(--accent);
          margin: 0 0 0.75rem;
        }
        .dev-hero h2 {
          font-size: clamp(2rem, 5vw, 3.6rem);
          margin: 0 0 0.75rem;
          color: inherit;
        }
        .dev-hero__actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 1.5rem;
        }
        .dev-hero .btn-ghost {
          border-color: color-mix(in srgb, #faf7f2 45%, transparent);
          color: #faf7f2;
        }
        .dev-section-title {
          text-align: center;
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          margin: 0 0 1.5rem;
        }
        .dev-board {
          display: grid;
          gap: 1.5rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .dev-board table {
          width: 100%;
          border-collapse: collapse;
          font-size: 1.05rem;
          background: var(--surface);
        }
        .dev-board caption {
          font-family: var(--font-display);
          font-size: 1.35rem;
          padding: 0.85rem 1rem;
          text-align: left;
          background: var(--field);
          color: var(--field-ink);
        }
        .dev-board th,
        .dev-board td {
          padding: 0.85rem 1rem;
          border-bottom: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          text-align: left;
          vertical-align: top;
        }
        .dev-board th {
          font-size: 0.8rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .dev-advocacion {
          background: var(--surface);
        }
        .dev-advocacion__grid {
          display: grid;
          gap: 2rem;
          align-items: center;
        }
        @media (min-width: 860px) {
          .dev-advocacion__grid {
            grid-template-columns: 0.85fr 1.15fr;
            gap: 3rem;
          }
        }
        .dev-advocacion__photo {
          width: 100%;
          max-width: 420px;
          margin-inline: auto;
          aspect-ratio: 4/5;
          object-fit: cover;
          border-radius: 50% 50% 42% 42%;
          border: 1px solid var(--accent);
          padding: 6px;
          background: var(--bg);
        }
        .dev-advocacion__frame {
          border: 1px solid var(--accent);
          padding: clamp(1.25rem, 3vw, 2rem);
          background: var(--bg);
        }
        .dev-advocacion__frame h2 {
          margin-top: 0;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
        }
        .dev-advocacion__frame blockquote {
          margin: 1.5rem 0 0;
          padding-left: 1rem;
          border-left: 2px solid var(--accent);
          font-style: italic;
        }
        .dev-advocacion__frame blockquote footer {
          margin-top: 0.75rem;
          font-style: normal;
          color: var(--muted);
          font-size: 0.95rem;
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
          padding: 0.4rem 0.9rem;
          border: 1px solid var(--accent);
          background: transparent;
          color: var(--ink);
          border-radius: 0;
          cursor: pointer;
          font: inherit;
          font-size: 0.9rem;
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
          border: 1px solid var(--accent);
          padding: 5px;
          background: var(--bg);
          cursor: zoom-in;
        }
        .dev-retablo img,
        .dev-retablo :global(.img-fallback) {
          width: 100%;
          aspect-ratio: 4/5;
          object-fit: cover;
          display: block;
        }
        .dev-sac {
          background: var(--surface);
        }
        .dev-sac__grid {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 700px) {
          .dev-sac__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .dev-sac__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .dev-card {
          border: 1px solid var(--accent);
          padding: 1.25rem;
          background: var(--bg);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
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
          border-radius: 0;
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
