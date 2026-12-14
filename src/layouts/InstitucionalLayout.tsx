'use client'

import { useMemo, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import {
  enlaceWhatsAppGeneral,
  enlaceWhatsAppSacramento,
  parroquia,
} from '@/data/parroquiaData'
import { SafeImage } from '@/components/SafeImage'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/Reveal'
import { TextReveal } from '@/components/TextReveal'
import { useScrollNav } from '@/hooks/useScrollNav'
import {
  Baby,
  Church,
  Clock,
  Cross,
  Droplets,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Gem,
  Sun,
} from 'lucide-react'

const SAC_ICON: Record<string, typeof Church> = {
  bautizo: Droplets,
  comunion: Sun,
  confirmacion: Cross,
  matrimonio: Gem,
  uncion: HeartHandshake,
  xv: Baby,
}

const SECTION_IDS = [
  'inicio',
  'horarios',
  'bienvenida',
  'sacramentos',
  'comunidad',
  'galeria',
  'ubicacion',
]

export function InstitucionalLayout() {
  const { identidad, horarios, sacramentos, pastorales, galeria, contacto, nav } =
    parroquia
  const [tab, setTab] = useState(sacramentos[0]?.id ?? 'bautizo')
  const activo = sacramentos.find((s) => s.id === tab) ?? sacramentos[0]
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null)
  const visibles = galeria.slice(0, 8)
  const SacIcon = SAC_ICON[activo?.id ?? ''] ?? Church
  const reduce = useReducedMotion()
  const sectionIds = useMemo(() => SECTION_IDS, [])
  const { compact, active } = useScrollNav(sectionIds)

  return (
    <div className="inst">
      <header className={`inst-nav${compact ? ' is-compact' : ''}`}>
        <a href="#inicio" className="inst-nav__brand">
          <SafeImage
            src={identidad.logo}
            alt=""
            className="inst-nav__logo"
            width={48}
            height={48}
            motif
            priority
          />
          <span>
            <strong>{identidad.nombreCorto}</strong>
            <small>{identidad.diocesis}</small>
          </span>
        </a>
        <nav className="inst-nav__links" aria-label="Principal">
          {nav.map((n) => {
            const id = n.href.replace('#', '')
            const isOn = active === id
            return (
              <a
                key={n.href}
                href={n.href}
                className={isOn ? 'is-active' : undefined}
                aria-current={isOn ? 'true' : undefined}
              >
                {n.label}
              </a>
            )
          })}
        </nav>
        <a className="btn-primary inst-nav__cta" href="#ubicacion">
          Soy nuevo / Visítanos
        </a>
      </header>

      <section id="inicio" className="inst-hero">
        <div className="inst-hero__copy">
          <p className="inst-hero__eyebrow motif-dot">{identidad.aniversario}</p>
          <TextReveal as="h1" className="inst-hero__title">
            {identidad.nombre}
          </TextReveal>
          <TextReveal as="p" className="inst-hero__city" delay={0.12}>
            {identidad.ciudad}, {identidad.estado}
          </TextReveal>
          <TextReveal as="p" className="inst-hero__lema" delay={0.2}>
            «{identidad.lema}»
          </TextReveal>
          <p className="inst-hero__lead">{identidad.bienvenidaParroco}</p>
          <div className="inst-hero__actions">
            <a className="btn-primary" href="#horarios">
              <Clock size={18} /> Horarios de Misa
            </a>
            <a
              className="btn-ghost"
              href={enlaceWhatsAppGeneral()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Contactar notaría
            </a>
          </div>
        </div>
        <div className="inst-hero__media hero-media">
          <SafeImage
            src="/images/hero-exterior.jpeg"
            alt="Fachada del templo y gruta de Lourdes al atardecer"
            className="inst-hero__photo hero-media__img motion-hero-photo"
            width={1200}
            height={900}
            priority
          />
          <div className="hero-media__overlay" aria-hidden />
        </div>
      </section>

      <section id="horarios" className="inst-strip" aria-label="Horarios destacados">
        <div className="container-narrow inst-strip__grid">
          {horarios.misas.map((b, i) => (
            <Reveal key={b.titulo} as="article" className="inst-strip__card glass-card" delay={i * 80}>
              <span className="inst-strip__icon" aria-hidden>
                <Church size={22} strokeWidth={1.75} />
              </span>
              <h2>{b.titulo}</h2>
              <p>{b.dias}</p>
              <ul>
                {b.horas.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              {b.nota ? <small>{b.nota}</small> : null}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="bienvenida" className="section-pad">
        <div className="container-narrow inst-welcome">
          <Reveal className="inst-welcome__text" delay={40}>
            <TextReveal as="h2">Bienvenida del párroco</TextReveal>
            <p className="inst-welcome__name">{identidad.parroco}</p>
            <p>{identidad.bienvenidaParroco}</p>
            <p>{identidad.historia}</p>
            <aside className="inst-welcome__aside glass-card">
              <h3>Misión</h3>
              <p>{identidad.mision}</p>
              <h3>Visión</h3>
              <p>{identidad.vision}</p>
            </aside>
          </Reveal>
          <Reveal as="figure" className="inst-welcome__photo" variant="mask" delay={120}>
            <div className="hero-media inst-welcome__frame">
              <SafeImage
                src="/images/hero-templo.jpeg"
                alt="Templo y gruta de Nuestra Señora de Lourdes"
                width={900}
                height={1100}
                className="hero-media__img"
              />
              <div className="hero-media__overlay" aria-hidden />
            </div>
            <figcaption>Templo y gruta · Nuestra Señora de Lourdes</figcaption>
          </Reveal>
        </div>
      </section>

      <section id="sacramentos" className="section-pad inst-sac">
        <div className="container-narrow">
          <Reveal>
            <TextReveal as="h2">Sacramentos y servicios</TextReveal>
            <p className="inst-lead">
              Requisitos claros y contacto directo con la oficina parroquial.
            </p>
          </Reveal>
          <LayoutGroup id="inst-sac-tabs">
            <div className="inst-tabs" role="tablist">
              {sacramentos.map((s) => {
                const Icon = SAC_ICON[s.id] ?? Church
                const on = tab === s.id
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={on ? 'is-active' : undefined}
                    onClick={() => setTab(s.id)}
                  >
                    {on && !reduce ? (
                      <motion.span
                        layoutId="inst-sac-pill"
                        className="inst-tabs__pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <Icon size={16} strokeWidth={2} aria-hidden />
                    <span>{s.nombre}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
          {activo && (
            <Reveal as="article" className="inst-panel glass-card" delay={60} key={activo.id}>
              <div>
                <div className="inst-panel__head">
                  <span className="inst-panel__icon" aria-hidden>
                    <SacIcon size={22} />
                  </span>
                  <h3>{activo.nombre}</h3>
                </div>
                <p>{activo.descripcion}</p>
                <ul>
                  {activo.requisitos.map((r) => (
                    <li key={r} className="motif-dot">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                className="btn-primary"
                href={enlaceWhatsAppSacramento(activo)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> Consultar por WhatsApp
              </a>
            </Reveal>
          )}
        </div>
      </section>

      <section id="comunidad" className="section-pad">
        <div className="container-narrow">
          <Reveal>
            <TextReveal as="h2">Vida pastoral</TextReveal>
          </Reveal>
          <div className="inst-pastoral">
            {pastorales.map((p, i) => (
              <Reveal
                key={p.id}
                as="article"
                className="inst-pastoral__card glass-card"
                delay={i * 70}
              >
                <h3 className="motif-dot">{p.nombre}</h3>
                <p>{p.descripcion}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="section-pad inst-gal">
        <div className="container-narrow">
          <Reveal>
            <h2>Galería</h2>
          </Reveal>
          <div className="inst-gal__grid">
            {visibles.map((f, i) => (
              <Reveal key={f.id} delay={i * 50} variant="scale">
                <button
                  type="button"
                  className="inst-gal__item gallery-zoom"
                  onClick={() => setLb({ src: f.src, alt: f.alt })}
                >
                  <SafeImage src={f.src} alt={f.alt} width={480} height={360} />
                  <span>{f.categoria}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer id="ubicacion" className="inst-foot">
        <div className="container-narrow inst-foot__grid">
          <div>
            <h2>Notaría y ubicación</h2>
            <p>
              <MapPin size={16} className="inline" /> {contacto.direccion},{' '}
              {contacto.colonia}, C.P. {contacto.cp}
              <br />
              {contacto.ciudad}, {contacto.estado}
            </p>
            <p>
              <Phone size={16} className="inline" />{' '}
              <a href={`tel:${contacto.telefono.replace(/\s/g, '')}`}>
                {contacto.telefono}
              </a>
            </p>
            <p>{contacto.horarioNotaria}</p>
            <p>
              <a href={contacto.facebook} target="_blank" rel="noreferrer">
                {contacto.facebookLabel}
              </a>
            </p>
            <a
              className="btn-primary"
              href={contacto.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Cómo llegar
            </a>
          </div>
          <iframe
            title="Mapa de la parroquia"
            src={contacto.mapsEmbed}
            className="inst-foot__map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="inst-foot__copy">
          © {new Date().getFullYear()} {identidad.nombre} · {identidad.diocesis}
        </p>
      </footer>

      {lb && <Lightbox src={lb.src} alt={lb.alt} onClose={() => setLb(null)} />}

      <style jsx>{`
        .inst-nav {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.15rem var(--page-margin);
          position: sticky;
          top: 0;
          z-index: 40;
          background: transparent;
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          border-bottom: 1px solid transparent;
          box-shadow: none;
          transition:
            padding 320ms var(--ease-out-quart),
            background 320ms ease,
            box-shadow 320ms ease,
            border-color 320ms ease;
        }
        .inst-nav.is-compact {
          padding: 0.65rem var(--page-margin);
          background: color-mix(in srgb, #fff 78%, transparent);
          backdrop-filter: blur(18px) saturate(1.2);
          -webkit-backdrop-filter: blur(18px) saturate(1.2);
          border-bottom: 1px solid color-mix(in srgb, #fff 55%, transparent);
          box-shadow: 0 8px 28px color-mix(in srgb, var(--ink) 6%, transparent);
        }
        .inst-nav__brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: inherit;
          min-width: 0;
        }
        .inst-nav__logo {
          width: 48px;
          height: 48px;
          object-fit: cover;
        }
        .inst-nav__brand strong {
          display: block;
          font-family: var(--font-display);
          font-size: 1rem;
          line-height: 1.2;
        }
        .inst-nav__brand small {
          color: var(--muted);
          font-size: 0.75rem;
        }
        .inst-nav__links {
          display: none;
          gap: 1.1rem;
          margin-left: auto;
          font-size: 0.92rem;
        }
        .inst-nav__links a {
          color: var(--ink);
          text-decoration: none;
          position: relative;
          opacity: 0.72;
          transition: opacity 200ms ease;
        }
        .inst-nav__links a:hover,
        .inst-nav__links a.is-active {
          opacity: 1;
        }
        .inst-nav__links a.is-active::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -0.35rem;
          height: 2px;
          border-radius: 2px;
          background: var(--field);
        }
        .inst-hero__title {
          font-size: clamp(2.2rem, 5vw, 4rem);
          margin: 0;
        }
        .inst-hero__city {
          display: block;
          margin: 0.35rem 0 0;
          font-size: clamp(1.05rem, 2vw, 1.4rem);
          color: var(--muted);
          font-family: var(--font-body);
          font-weight: 500;
          letter-spacing: 0;
        }
        .inst-nav__cta {
          margin-left: auto;
          font-size: 0.88rem;
          padding-inline: 1rem;
        }
        @media (min-width: 1024px) {
          .inst-nav__links {
            display: flex;
          }
          .inst-nav__cta {
            margin-left: 0;
          }
        }

        .inst-hero {
          display: grid;
          gap: 2rem;
          padding: clamp(2rem, 5vw, 4rem) var(--page-margin) 3rem;
          align-items: center;
        }
        @media (min-width: 900px) {
          .inst-hero {
            grid-template-columns: 1fr 1.05fr;
            gap: 3rem;
            min-height: min(82vh, 760px);
          }
        }
        .inst-hero__eyebrow {
          color: var(--accent);
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin: 0 0 0.75rem;
        }
        .inst-hero__lema {
          font-family: var(--font-display);
          font-size: clamp(1.2rem, 2vw, 1.55rem);
          color: var(--accent);
          margin: 1.15rem 0;
        }
        .inst-hero__lead {
          font-size: clamp(1.05rem, 1.2vw, 1.15rem);
          line-height: 1.55;
          color: var(--muted);
          max-width: 38rem;
          margin: 0 0 1.5rem;
        }
        .inst-hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .inst-hero__media {
          width: 100%;
          min-width: 0;
          aspect-ratio: 4 / 3;
          box-shadow:
            0 1px 2px color-mix(in srgb, var(--ink) 8%, transparent),
            0 24px 48px color-mix(in srgb, var(--ink) 14%, transparent);
        }
        .inst-hero__photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 40%;
          display: block;
          background: var(--surface);
        }

        .inst-strip {
          background: transparent;
          padding: clamp(2rem, 4vw, 3rem) var(--page-margin);
        }
        .inst-strip__grid {
          display: grid;
          gap: 1.15rem;
        }
        @media (min-width: 768px) {
          .inst-strip__grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.35rem;
          }
        }
        .inst-strip__card {
          border-radius: 1.25rem;
          padding: 1.6rem 1.4rem;
          min-height: 100%;
        }
        .inst-strip__icon {
          display: grid;
          place-items: center;
          width: 2.6rem;
          height: 2.6rem;
          border-radius: 0.85rem;
          background: color-mix(in srgb, var(--field) 10%, var(--surface));
          color: var(--field);
          margin-bottom: 0.85rem;
        }
        .inst-strip__card h2 {
          font-size: 1.35rem;
          margin: 0 0 0.35rem;
        }
        .inst-strip__card p {
          color: var(--muted);
          margin: 0 0 0.9rem;
          font-size: 0.92rem;
        }
        .inst-strip__card ul {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .inst-strip__card li {
          background: var(--surface);
          padding: 0.35rem 0.7rem;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.92rem;
        }
        .inst-strip__card small {
          display: block;
          margin-top: 0.9rem;
          color: var(--muted);
          line-height: 1.4;
          font-size: 0.8rem;
        }

        .inst-welcome {
          display: grid;
          gap: 2rem;
          align-items: start;
        }
        @media (min-width: 900px) {
          .inst-welcome {
            grid-template-columns: 1.15fr 0.85fr;
            gap: 2.5rem;
          }
        }
        .inst-welcome h2 {
          font-size: clamp(2rem, 3.5vw, 3rem);
          margin: 0 0 0.5rem;
        }
        .inst-welcome__name {
          color: var(--accent);
          font-weight: 600;
          margin: 0 0 1rem;
        }
        .inst-welcome__aside {
          padding: 1.5rem 1.35rem;
          border-radius: 1.25rem;
          margin-top: 1.5rem;
        }
        .inst-welcome__aside h3 {
          margin: 0 0 0.5rem;
          font-size: 1.3rem;
        }
        .inst-welcome__aside h3 + p + h3 {
          margin-top: 1.35rem;
        }
        .inst-welcome__photo {
          margin: 0;
        }
        .inst-welcome__frame {
          aspect-ratio: 4 / 5;
          box-shadow:
            0 1px 2px color-mix(in srgb, var(--ink) 8%, transparent),
            0 18px 40px color-mix(in srgb, var(--ink) 12%, transparent);
        }
        .inst-welcome__photo :global(img),
        .inst-welcome__photo :global(.img-fallback) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .inst-welcome__photo figcaption {
          margin-top: 0.75rem;
          color: var(--muted);
          font-size: 0.88rem;
        }

        .inst-lead {
          color: var(--muted);
          max-width: 36rem;
          font-size: 1.05rem;
        }
        .inst-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin: 1.75rem 0 1rem;
        }
        .inst-tabs button {
          position: relative;
          z-index: 0;
          min-height: var(--touch-min);
          padding: 0.55rem 1rem;
          border-radius: 999px;
          border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent);
          background: var(--bg);
          color: var(--ink);
          cursor: pointer;
          font: inherit;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .inst-tabs__pill {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: var(--field);
          z-index: -1;
        }
        .inst-tabs button.is-active {
          color: var(--field-ink);
          border-color: transparent;
          background: transparent;
        }
        .inst-tabs button.is-active:not(:has(.inst-tabs__pill)) {
          background: var(--field);
        }
        .inst-tabs button > :not(.inst-tabs__pill) {
          position: relative;
        }
        .inst-panel {
          display: grid;
          gap: 1.5rem;
          padding: clamp(1.35rem, 3vw, 2rem);
          border-radius: 1.35rem;
        }
        @media (min-width: 720px) {
          .inst-panel {
            grid-template-columns: 1fr auto;
            align-items: end;
          }
        }
        .inst-panel__head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.65rem;
        }
        .inst-panel__icon {
          display: grid;
          place-items: center;
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 0.9rem;
          background: color-mix(in srgb, var(--accent) 18%, var(--surface));
          color: var(--field);
        }
        .inst-panel h3 {
          margin: 0;
          font-size: 1.55rem;
        }
        .inst-panel ul {
          padding-left: 0;
          list-style: none;
          display: grid;
          gap: 0.55rem;
          margin: 1rem 0 0;
        }

        .inst-pastoral {
          display: grid;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        @media (min-width: 700px) {
          .inst-pastoral {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .inst-pastoral__card {
          border-radius: 1.25rem;
          padding: 1.45rem 1.3rem;
        }
        .inst-pastoral h3 {
          font-size: 1.2rem;
          margin: 0 0 0.45rem;
        }

        .inst-gal {
          background: transparent;
        }
        .inst-gal__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
          margin-top: 1.5rem;
        }
        @media (min-width: 800px) {
          .inst-gal__grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 1rem;
          }
        }
        .inst-gal__item {
          position: relative;
          border: 0;
          padding: 0;
          background: transparent;
          cursor: zoom-in;
          overflow: hidden;
          border-radius: 1rem;
          aspect-ratio: 4 / 3;
          box-shadow:
            0 1px 2px color-mix(in srgb, var(--ink) 8%, transparent),
            0 12px 28px color-mix(in srgb, var(--ink) 10%, transparent);
          transition:
            transform 300ms var(--ease-out-quart),
            box-shadow 300ms var(--ease-out-quart);
        }
        .inst-gal__item:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow:
            0 2px 6px color-mix(in srgb, var(--ink) 10%, transparent),
            0 22px 44px color-mix(in srgb, var(--ink) 16%, transparent);
        }
        .inst-gal__item img,
        .inst-gal__item :global(.img-fallback) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .inst-gal__item span {
          position: absolute;
          left: 0.65rem;
          bottom: 0.65rem;
          background: color-mix(in srgb, #0f2942 78%, transparent);
          color: #fff;
          font-size: 0.72rem;
          padding: 0.3rem 0.6rem;
          border-radius: 999px;
        }

        .inst-foot {
          background: var(--field);
          color: var(--field-ink);
          padding: 3.5rem var(--page-margin) 2rem;
        }
        .inst-foot h2 {
          color: inherit;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
        }
        .inst-foot a {
          color: inherit;
        }
        .inst-foot__grid {
          display: grid;
          gap: 2rem;
        }
        @media (min-width: 860px) {
          .inst-foot__grid {
            grid-template-columns: 1fr 1.1fr;
            align-items: stretch;
          }
        }
        .inst-foot__map {
          width: 100%;
          min-height: 280px;
          border: 0;
          border-radius: 1.25rem;
        }
        .inst-foot__copy {
          margin: 2rem 0 0;
          opacity: 0.65;
          font-size: 0.85rem;
          text-align: center;
        }
        :global(.inline) {
          display: inline;
          vertical-align: -2px;
          margin-right: 0.25rem;
        }
      `}</style>
    </div>
  )
}
