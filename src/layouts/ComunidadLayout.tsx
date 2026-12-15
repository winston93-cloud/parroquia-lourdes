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
import { InfoModal } from '@/components/InfoModal'
import { HeroRotator } from '@/components/HeroRotator'
import { GaleriaCoverflow } from '@/components/GaleriaCoverflow'
import { Reveal } from '@/components/Reveal'
import { useHeroParallax } from '@/hooks/useHeroParallax'
import type { Sacramento } from '@/data/parroquiaData'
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
  const { identidad, horarios, sacramentos, pastorales, galeria, contacto, nav } =
    parroquia
  const [proxima, setProxima] = useState(() => calcularProximaMisa())
  const [filtro, setFiltro] = useState<string>('todos')
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null)
  const [sacOpen, setSacOpen] = useState<Sacramento | null>(null)
  const { sectionRef: heroRef, mediaRef: heroMediaRef } = useHeroParallax(130)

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

      <section id="inicio" className="com-hero" ref={heroRef}>
        <div className="com-hero__media hero-parallax-media" ref={heroMediaRef}>
          <HeroRotator imgClassName="com-hero__photo" />
          <div className="com-hero__scrim" aria-hidden />
        </div>
        <div className="com-hero__copy motion-hero-copy">
          <p className="com-kicker">{identidad.aniversario}</p>
          <h1>Fe que se vive en comunidad</h1>
          <p>{identidad.lema}</p>
          <div className="com-hero__actions">
            <a className="btn-primary" href="#horarios">
              Próxima misa
            </a>
            <a className="btn-ghost btn-ghost--on-dark" href="#comunidad">
              Grupos pastorales
            </a>
          </div>
        </div>
      </section>

      <section className="com-bento section-pad">
        <article className="com-bento__welcome glass-card lift-card">
          <p className="com-kicker">Bienvenida</p>
          <h2>Una casa abierta</h2>
          <p className="com-bento__lead">{identidad.bienvenidaParroco}</p>
          <a className="btn-primary" href="#sacramentos">
            Conocer sacramentos
          </a>
        </article>

        <article id="horarios" className="com-bento__next motion-pulse-once lift-card">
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

        <article className="com-bento__oficina glass-card lift-card">
          <p className="com-kicker">Oficina parroquial</p>
          <h2>Horario de oficina</h2>
          <ul className="com-bento__oficina-list">
            {horarios.oficina.map((b) => (
              <li key={b.titulo}>
                <strong>{b.titulo}</strong>
                <span>
                  {b.dias} · {b.horas.join(' · ')}
                </span>
              </li>
            ))}
          </ul>
          <p className="com-bento__oficina-note">{contacto.horarioOficina}</p>
        </article>

        <div className="com-bento__mosaic">
          {mosaico.slice(0, 3).map((f, i) => (
            <Reveal key={f.id} delay={i * 90} variant="scale">
              <button
                type="button"
                className="com-bento__shot-btn gallery-zoom"
                onClick={() => setLb({ src: f.src, alt: f.alt })}
              >
                <SafeImage
                  src={f.src}
                  alt={f.alt}
                  width={400}
                  height={400}
                  className="com-bento__shot"
                />
              </button>
            </Reveal>
          ))}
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
              <article key={s.id} className="com-card com-card--sac glass-card hover-reveal">
                <span className="hover-reveal__mark" aria-hidden />
                <h3>{s.nombre}</h3>
                <p>{s.descripcion}</p>
                <div className="com-card__actions">
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setSacOpen(s)}
                  >
                    Más info
                  </button>
                  <a
                    className="btn-primary"
                    href={enlaceWhatsAppSacramento(s)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> Consultar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="comunidad" className="section-pad com-groups">
        <div className="container-narrow">
          <Reveal>
            <p className="com-kicker">Participa</p>
            <h2>Grupos y pastorales</h2>
          </Reveal>
          <div className="com-groups__grid">
            {pastorales.map((p, i) => {
              const Icon = ICONS[p.icono]
              return (
                <Reveal
                  key={p.id}
                  as="article"
                  className="com-card glass-card hover-reveal"
                  delay={i * 70}
                >
                  <span className="com-card__icon hover-reveal__icon" aria-hidden>
                    <Icon size={26} strokeWidth={1.85} />
                  </span>
                  <h3>{p.nombre}</h3>
                  <p className="com-card__meta">Coordinación</p>
                  <p>{p.encargado}</p>
                  {p.descripcion ? <p className="com-card__desc">{p.descripcion}</p> : null}
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="galeria" className="section-pad com-feed">
        <div className="container-narrow">
          <h2>Vida en fotos</h2>
          <GaleriaCoverflow
            fotos={mosaico}
            onOpen={(f) => setLb({ src: f.src, alt: f.alt })}
          />
        </div>
      </section>

      <section id="ubicacion" className="section-pad">
        <div className="container-narrow com-map-card glass-card">
          <div>
            <h2>Encuéntranos</h2>
            <p>
              {contacto.direccion}, {contacto.colonia}
              <br />
              C.P. {contacto.cp} · {contacto.ciudad}
            </p>
            <p>{contacto.telefono}</p>
            <p>
              <strong>Horario de oficina:</strong> {contacto.horarioOficina}
            </p>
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
      <InfoModal
        open={!!sacOpen}
        onClose={() => setSacOpen(null)}
        tone="com"
        title={sacOpen?.nombre ?? ''}
        description={sacOpen?.descripcion}
        items={sacOpen?.requisitos}
        secciones={sacOpen?.secciones}
        notas={sacOpen?.notas}
        ctaHref={sacOpen ? enlaceWhatsAppSacramento(sacOpen) : undefined}
        ctaLabel="Consultar por WhatsApp"
      />

      <style jsx>{`
        .com-nav {
          position: sticky;
          top: calc(var(--vista-switcher-h) + 0.55rem + env(safe-area-inset-top, 0px));
          z-index: 40;
          margin: 0.75rem var(--page-margin) 0;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.45rem 0.55rem 0.45rem 0.75rem;
          background: color-mix(in srgb, #fff 74%, transparent);
          border-radius: 999px;
          border: 1px solid color-mix(in srgb, #fff 65%, transparent);
          backdrop-filter: blur(16px) saturate(1.25);
          -webkit-backdrop-filter: blur(16px) saturate(1.25);
          box-shadow:
            0 1px 2px color-mix(in srgb, #0284c7 12%, transparent),
            0 16px 36px color-mix(in srgb, #0284c7 16%, transparent);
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
          transition: color 300ms ease-out, transform 300ms ease-out;
        }
        .com-nav nav a:hover {
          color: var(--sky);
          transform: translateY(-1px);
        }
        .com-nav__wa {
          margin-left: auto;
          font-size: 0.88rem;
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
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 700;
        }

        .com-hero {
          position: relative;
          min-height: min(78vh, 720px);
          display: grid;
          align-items: end;
          overflow: hidden;
          color: #fff;
          margin-top: -0.25rem;
        }
        .com-hero__media {
          position: absolute;
          inset: 0;
        }
        .com-hero__photo {
          width: 100% !important;
          height: 100% !important;
          max-width: none !important;
          object-fit: cover;
          object-position: center 35%;
          display: block;
        }
        .com-hero__copy {
          position: relative;
          z-index: 1;
          padding: clamp(2.5rem, 7vw, 4.5rem) var(--page-margin)
            clamp(2.25rem, 5vw, 3.5rem);
          max-width: 42rem;
        }
        .com-hero h1 {
          font-size: clamp(2.5rem, 6.5vw, 4.4rem);
          margin: 0 0 0.65rem;
          color: #fff;
          text-shadow: 0 14px 36px color-mix(in srgb, #000 35%, transparent);
        }
        .com-hero__copy > p:not(.com-kicker) {
          margin: 0;
          font-size: clamp(1.05rem, 2vw, 1.25rem);
          color: color-mix(in srgb, #fff 88%, transparent);
        }
        .com-hero .com-kicker {
          color: #fdba74;
        }
        .com-hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1.5rem;
        }

        .com-bento {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 900px) {
          .com-bento {
            grid-template-columns: 1.15fr 1fr;
            grid-template-rows: auto auto auto;
            gap: 1.15rem;
          }
          .com-bento__welcome {
            grid-row: 1 / span 3;
          }
        }
        .com-bento__welcome,
        .com-bento__next,
        .com-bento__oficina {
          border-radius: 1.25rem;
          padding: clamp(1.45rem, 3vw, 2.2rem);
        }
        .com-bento__oficina {
          background: rgba(255, 255, 255, 0.82) !important;
          border: 1px solid color-mix(in srgb, #0284c7 22%, transparent);
          box-shadow:
            0 2px 8px rgba(2, 132, 199, 0.08),
            0 16px 36px rgba(2, 132, 199, 0.14);
        }
        .com-bento__oficina h2 {
          font-size: clamp(1.55rem, 2.8vw, 2rem);
          margin: 0 0 0.85rem;
        }
        .com-bento__oficina-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.65rem;
        }
        .com-bento__oficina-list li {
          display: grid;
          gap: 0.15rem;
          padding: 0.65rem 0.75rem;
          border-radius: 0.85rem;
          background: color-mix(in srgb, #0284c7 8%, #fff);
        }
        .com-bento__oficina-list strong {
          font-size: 0.92rem;
          color: #0369a1;
        }
        .com-bento__oficina-list span {
          font-size: 0.95rem;
          color: var(--ink);
        }
        .com-bento__oficina-note {
          margin: 0.85rem 0 0;
          font-size: 0.85rem;
          color: var(--muted);
        }
        .com-bento__welcome {
          background: rgba(255, 255, 255, 0.78) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.7);
          box-shadow:
            0 2px 8px rgba(2, 132, 199, 0.08),
            0 18px 40px rgba(2, 132, 199, 0.14),
            0 32px 64px rgba(217, 119, 6, 0.08);
        }
        .com-bento__welcome h2 {
          font-size: clamp(1.9rem, 3.5vw, 2.6rem);
          margin: 0 0 0.75rem;
        }
        .com-bento__lead {
          color: var(--muted);
          line-height: 1.55;
          margin: 0 0 1.25rem;
        }

        .com-bento__next {
          background:
            linear-gradient(
              145deg,
              #0369a1 0%,
              #0284c7 48%,
              #38bdf8 78%,
              #d97706 140%
            );
          color: #fff;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.35);
          box-shadow:
            0 4px 12px rgba(3, 105, 161, 0.3),
            0 24px 52px rgba(2, 132, 199, 0.4),
            0 0 48px rgba(56, 189, 248, 0.35),
            0 0 64px rgba(217, 119, 6, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.35);
        }
        .com-bento__next:hover {
          box-shadow:
            0 8px 20px rgba(3, 105, 161, 0.35),
            0 32px 64px rgba(2, 132, 199, 0.48),
            0 0 56px rgba(217, 119, 6, 0.3);
        }
        .com-bento__next-icon {
          position: absolute;
          right: 1.1rem;
          top: 1.1rem;
          width: 3.5rem;
          height: 3.5rem;
          border-radius: 999px;
          display: grid;
          place-items: center;
          background: color-mix(in srgb, #fff 18%, transparent);
          color: #fff;
        }
        .com-bento__next .com-kicker {
          color: #fde68a;
        }
        .com-bento__live {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
        }
        .com-bento__next h2 {
          color: inherit;
          font-size: clamp(1.9rem, 3.4vw, 2.55rem);
          margin: 0;
          max-width: 16ch;
        }
        .com-bento__when {
          font-size: clamp(1.2rem, 2.2vw, 1.45rem);
          font-weight: 700;
          margin: 0.65rem 0 0.15rem;
        }
        .com-bento__hora {
          margin: 0;
          font-size: clamp(2.5rem, 6vw, 3.5rem);
          font-weight: 800;
          font-family: var(--font-display);
          letter-spacing: -0.03em;
          line-height: 1;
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
          transition: transform 300ms ease-out, box-shadow 300ms ease-out;
        }
        .com-bento__cta:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 24px color-mix(in srgb, #000 18%, transparent);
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
        .com-bento__shot-btn {
          border: 0;
          padding: 0;
          background: transparent;
          cursor: zoom-in;
          border-radius: 1.25rem;
          overflow: hidden;
          display: block;
          width: 100%;
          box-shadow:
            0 1px 2px color-mix(in srgb, #0c4a6e 10%, transparent),
            0 12px 28px color-mix(in srgb, #0284c7 16%, transparent);
          transition: transform 300ms ease-out, box-shadow 300ms ease-out;
        }
        .com-bento__shot-btn:hover {
          transform: translateY(-4px) scale(1.02);
        }
        .com-bento__shot {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          display: block;
        }

        .com-groups h2,
        #sacramentos h2,
        .com-feed h2,
        #ubicacion h2 {
          font-size: clamp(1.9rem, 3.5vw, 2.8rem);
          margin: 0 0 1.25rem;
        }
        .com-groups__grid,
        .com-sac-grid {
          display: grid;
          gap: 0.95rem;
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
          border-radius: 1.25rem;
          padding: 1.25rem 1.2rem;
          min-height: 100%;
          background: rgba(255, 255, 255, 0.78) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.7);
          box-shadow:
            0 2px 8px rgba(2, 132, 199, 0.08),
            0 16px 36px rgba(2, 132, 199, 0.14),
            0 28px 56px rgba(217, 119, 6, 0.08);
        }
        .com-card__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
          margin-top: 0.25rem;
        }
        .com-card__icon {
          display: grid;
          place-items: center;
          width: 3.1rem;
          height: 3.1rem;
          border-radius: 1rem;
          background: color-mix(in srgb, var(--sky) 14%, #fff);
          color: var(--sky);
          margin-bottom: 1rem;
          transition: transform 300ms ease-out, background 300ms ease-out;
        }
        .com-card:hover .com-card__icon {
          transform: scale(1.08);
          background: color-mix(in srgb, var(--accent) 18%, #fff);
          color: var(--accent);
        }
        .com-card h3 {
          margin: 0 0 0.55rem;
          font-size: 1.12rem;
          line-height: 1.25;
        }
        .com-card__meta {
          margin: 0 0 0.2rem !important;
          color: color-mix(in srgb, var(--sky) 70%, var(--muted)) !important;
          font-size: 0.72rem !important;
          font-weight: 650;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .com-card p {
          margin: 0;
          color: var(--ink);
          font-size: 0.95rem;
          line-height: 1.4;
        }
        .com-card__desc {
          margin-top: 0.55rem !important;
          color: var(--muted) !important;
          font-size: 0.9rem !important;
        }
        .com-card--sac {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .com-card--sac .btn-primary {
          align-self: flex-start;
          background: linear-gradient(135deg, #d97706 0%, #f59e0b 55%, #0284c7 160%);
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
          border: 1px solid color-mix(in srgb, #0284c7 22%, transparent);
          background: color-mix(in srgb, #fff 70%, transparent);
          color: var(--ink);
          cursor: pointer;
          font: inherit;
          font-size: 0.88rem;
          transition:
            background 300ms ease-out,
            color 300ms ease-out,
            transform 300ms ease-out;
        }
        .com-filters button:hover {
          transform: translateY(-1px);
        }
        .com-filters button.is-active {
          background: var(--sky);
          color: #fff;
          border-color: var(--sky);
          font-weight: 600;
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
          border-radius: 1.25rem;
          overflow: hidden;
          width: 100%;
          height: 100%;
          aspect-ratio: 1;
          box-shadow:
            0 1px 2px color-mix(in srgb, #0c4a6e 10%, transparent),
            0 14px 30px color-mix(in srgb, #0284c7 16%, transparent);
          display: block;
          transition: transform 300ms ease-out, box-shadow 300ms ease-out;
        }
        .com-masonry button:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow:
            0 6px 16px color-mix(in srgb, #0c4a6e 12%, transparent),
            0 26px 52px color-mix(in srgb, #0284c7 28%, transparent),
            0 0 28px color-mix(in srgb, #d97706 18%, transparent);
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
          backdrop-filter: blur(8px);
          color: #fff;
          font-size: 0.72rem;
          padding: 0.3rem 0.6rem;
          border-radius: 999px;
        }

        .com-map-card {
          display: grid;
          gap: 1.25rem;
          border-radius: 1.25rem;
          padding: 1.5rem;
        }
        @media (min-width: 800px) {
          .com-map-card {
            grid-template-columns: 0.9fr 1.1fr;
            align-items: center;
            padding: 1.75rem;
          }
        }
        .com-map-card iframe {
          width: 100%;
          min-height: 260px;
          border: 0;
          border-radius: 1.15rem;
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
