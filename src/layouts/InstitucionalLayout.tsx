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
import { InfoModal } from '@/components/InfoModal'
import { HeroRotator } from '@/components/HeroRotator'
import { GaleriaCoverflow } from '@/components/GaleriaCoverflow'
import { Reveal } from '@/components/Reveal'
import { useScrollNav } from '@/hooks/useScrollNav'
import { useHeroParallax } from '@/hooks/useHeroParallax'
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
  const [sacModal, setSacModal] = useState(false)
  const visibles = galeria.slice(0, 8)
  const SacIcon = SAC_ICON[activo?.id ?? ''] ?? Church
  const reduce = useReducedMotion()
  const sectionIds = useMemo(() => SECTION_IDS, [])
  const { compact, active } = useScrollNav(sectionIds)
  const { sectionRef: heroRef, mediaRef: heroMediaRef } = useHeroParallax(130)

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
          <span className="inst-nav__cta-full">Soy nuevo / Visítanos</span>
          <span className="inst-nav__cta-short">Visítanos</span>
        </a>
      </header>

      <section id="inicio" className="inst-hero" ref={heroRef}>
        <div className="inst-hero__bleed hero-parallax-media" ref={heroMediaRef}>
          <HeroRotator imgClassName="inst-hero__photo" />
          <div className="inst-hero__scrim" aria-hidden />
        </div>
        <div className="inst-hero__copy motion-hero-copy">
          <p className="inst-hero__eyebrow">{identidad.aniversario}</p>
          <h1>{identidad.nombre}</h1>
          <p className="inst-hero__city">
            {identidad.ciudad}, {identidad.estado}
          </p>
          <p className="inst-hero__lema">«{identidad.lema}»</p>
          <div className="inst-hero__actions">
            <a className="btn-primary" href="#horarios">
              <Clock size={18} /> Horarios de Misa
            </a>
            <a
              className="btn-ghost btn-ghost--on-dark"
              href={enlaceWhatsAppGeneral()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Contactar oficina
            </a>
          </div>
        </div>
      </section>

      <section id="horarios" className="inst-strip" aria-label="Horarios destacados">
        <div className="container-narrow">
          <Reveal>
            <p className="inst-kicker">Celebraciones</p>
            <h2 className="inst-strip__title">Horarios de Misa</h2>
          </Reveal>
          <div className="inst-strip__grid">
            {horarios.misas.map((b, i) => (
              <Reveal
                key={b.titulo}
                as="article"
                className="inst-strip__col glass-card lift-card"
                delay={i * 80}
              >
                <h3>{b.titulo}</h3>
                <p className="inst-strip__days">{b.dias}</p>
                <ul>
                  {b.horas.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {b.nota ? <small>{b.nota}</small> : null}
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="inst-kicker" style={{ marginTop: '2rem' }}>
              Atención
            </p>
            <h2 className="inst-strip__title">Horario de oficina</h2>
          </Reveal>
          <div className="inst-strip__grid inst-strip__grid--oficina">
            {horarios.oficina.map((b, i) => (
              <Reveal
                key={b.titulo}
                as="article"
                className="inst-strip__col glass-card lift-card inst-strip__col--oficina"
                delay={140 + i * 70}
              >
                <h3>{b.titulo}</h3>
                <p className="inst-strip__days">{b.dias}</p>
                <ul>
                  {b.horas.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {b.nota ? <small>{b.nota}</small> : null}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="bienvenida" className="section-pad">
        <div className="container-narrow inst-welcome">
          <Reveal className="inst-welcome__text" delay={40}>
            <p className="inst-kicker">Párroco</p>
            <h2>Bienvenida</h2>
            <p className="inst-welcome__name">{identidad.parroco}</p>
            <p>{identidad.bienvenidaParroco}</p>
            <p>{identidad.historia}</p>
            <div className="inst-welcome__mv">
              <div className="glass-card">
                <h3>Misión</h3>
                <p>{identidad.mision}</p>
              </div>
              <div className="glass-card">
                <h3>Visión</h3>
                <p>{identidad.vision}</p>
              </div>
            </div>
          </Reveal>
          <Reveal as="figure" className="inst-welcome__photo lift-card" delay={120}>
            <SafeImage
              src="/images/clean/hero-altar.jpg"
              alt="Altar del templo parroquial"
              width={1280}
              height={960}
              className="inst-welcome__img"
            />
            <figcaption>Interior del templo · Nuestra Señora de Lourdes</figcaption>
          </Reveal>
        </div>
      </section>

      <section id="sacramentos" className="section-pad inst-sac">
        <div className="container-narrow">
          <Reveal>
            <p className="inst-kicker">Oficina parroquial</p>
            <h2>Sacramentos y servicios</h2>
            <p className="inst-lead">
              Requisitos claros y contacto directo con la oficina.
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
            <Reveal
              as="article"
              className="inst-panel glass-card hover-reveal"
              delay={60}
              key={activo.id}
            >
              <div>
                <div className="inst-panel__head">
                  <span className="hover-reveal__icon inst-panel__icon">
                    <SacIcon size={22} aria-hidden />
                  </span>
                  <h3>{activo.nombre}</h3>
                </div>
                <p>{activo.descripcion}</p>
                <p className="inst-panel__hint">
                  {activo.requisitos.length} requisitos · consulta en oficina
                </p>
              </div>
              <div className="inst-panel__actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setSacModal(true)}
                >
                  Ver requisitos
                </button>
                <a
                  className="btn-primary"
                  href={enlaceWhatsAppSacramento(activo)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section id="comunidad" className="section-pad">
        <div className="container-narrow">
          <Reveal>
            <p className="inst-kicker">Comunidad</p>
            <h2>Vida pastoral</h2>
          </Reveal>
          <div className="inst-pastoral">
            {pastorales.map((p, i) => (
              <Reveal
                key={p.id}
                as="article"
                className="inst-pastoral__card glass-card hover-reveal"
                delay={i * 70}
              >
                <span className="hover-reveal__mark" aria-hidden />
                <h3>{p.nombre}</h3>
                <p className="inst-pastoral__meta">Coordinación</p>
                <p>{p.encargado}</p>
                {p.descripcion ? <p className="inst-pastoral__desc">{p.descripcion}</p> : null}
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
          <GaleriaCoverflow
            fotos={visibles}
            onOpen={(f) => setLb({ src: f.src, alt: f.alt })}
          />
        </div>
      </section>

      <footer id="ubicacion" className="inst-foot">
        <div className="container-narrow inst-foot__grid">
          <div>
            <h2>Oficina y ubicación</h2>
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
            <p>
              <strong>Horario de oficina:</strong> {contacto.horarioOficina}
            </p>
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
      <InfoModal
        open={sacModal && !!activo}
        onClose={() => setSacModal(false)}
        tone="inst"
        title={activo?.nombre ?? ''}
        description={activo?.descripcion}
        items={activo?.requisitos}
        secciones={activo?.secciones}
        notas={activo?.notas}
        ctaHref={activo ? enlaceWhatsAppSacramento(activo) : undefined}
        ctaLabel="Consultar por WhatsApp"
      />

      <style jsx>{`
        .inst-nav {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.15rem var(--page-margin);
          position: sticky;
          top: calc(var(--vista-switcher-h) + 0.55rem + env(safe-area-inset-top, 0px));
          z-index: 40;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition:
            padding 320ms ease-out,
            background 320ms ease-out,
            box-shadow 320ms ease-out,
            border-color 320ms ease-out;
        }
        .inst-nav.is-compact {
          padding: 0.65rem var(--page-margin);
          background: color-mix(in srgb, #ffffff 82%, transparent);
          backdrop-filter: blur(18px) saturate(1.25);
          -webkit-backdrop-filter: blur(18px) saturate(1.25);
          border-bottom: 1px solid color-mix(in srgb, #0f2942 8%, transparent);
          box-shadow: 0 10px 32px color-mix(in srgb, #0f2942 8%, transparent);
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
          font-size: 0.92rem;
          line-height: 1.2;
        }
        .inst-nav__brand small {
          color: var(--muted);
          font-size: 0.75rem;
        }
        .inst-nav__links {
          display: none;
          gap: 1.15rem;
          margin-left: auto;
          font-size: 0.92rem;
        }
        .inst-nav__links a {
          color: var(--ink);
          text-decoration: none;
          position: relative;
          opacity: 0.7;
          transition: opacity 300ms ease-out, transform 300ms ease-out;
        }
        .inst-nav__links a:hover,
        .inst-nav__links a.is-active {
          opacity: 1;
        }
        .inst-nav__links a:hover {
          transform: translateY(-1px);
        }
        .inst-nav__links a.is-active::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -0.35rem;
          height: 2px;
          border-radius: 2px;
          background: var(--accent);
        }
        .inst-nav__cta {
          margin-left: auto;
          font-size: 0.82rem;
          padding-inline: 0.85rem;
          flex-shrink: 0;
        }
        .inst-nav__cta-full {
          display: none;
        }
        .inst-nav__cta-short {
          display: inline;
        }
        @media (min-width: 480px) {
          .inst-nav__cta-full {
            display: inline;
          }
          .inst-nav__cta-short {
            display: none;
          }
          .inst-nav__brand strong {
            font-size: 1rem;
          }
        }
        @media (min-width: 1024px) {
          .inst-nav__links {
            display: flex;
          }
          .inst-nav__cta {
            margin-left: 0;
            font-size: 0.88rem;
            padding-inline: 1rem;
          }
        }

        .inst-kicker {
          margin: 0 0 0.45rem;
          font-size: 0.78rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 600;
        }

        .inst-hero {
          position: relative;
          min-height: min(90vh, 860px);
          display: grid;
          align-items: end;
          overflow: hidden;
          color: #f8fafc;
        }
        .inst-hero__copy {
          position: relative;
          z-index: 1;
          padding: clamp(3rem, 8vw, 5.5rem) var(--page-margin)
            clamp(2.75rem, 6vw, 4.25rem);
          max-width: 46rem;
        }
        .inst-hero__eyebrow {
          color: #f5e6b8;
          font-size: 0.82rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          margin: 0 0 0.9rem;
        }
        .inst-hero h1 {
          font-size: clamp(2.8rem, 7.2vw, 5.4rem);
          margin: 0;
          color: #fff;
          text-wrap: balance;
          text-shadow: 0 12px 40px color-mix(in srgb, #000 35%, transparent);
        }
        .inst-hero__city {
          margin: 0.7rem 0 0;
          font-size: clamp(1.05rem, 2vw, 1.3rem);
          color: color-mix(in srgb, #fff 80%, transparent);
          font-weight: 500;
        }
        .inst-hero__lema {
          font-family: var(--font-display);
          font-size: clamp(1.3rem, 2.3vw, 1.75rem);
          color: #f5e6b8;
          margin: 1.15rem 0 1.7rem;
        }
        .inst-hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        @media (max-width: 640px) {
          .inst-hero__actions {
            flex-direction: column;
            align-items: stretch;
            width: 100%;
            max-width: 22rem;
          }
          .inst-hero__actions :global(.btn-primary),
          .inst-hero__actions :global(.btn-ghost) {
            width: 100%;
            justify-content: center;
          }
        }

        .inst-strip {
          padding: clamp(3.25rem, 7vw, 5.5rem) var(--page-margin);
          background: transparent;
        }
        .inst-strip__title {
          font-size: clamp(2.1rem, 3.8vw, 3rem);
          margin: 0 0 2rem;
        }
        .inst-strip__grid {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 768px) {
          .inst-strip__grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.15rem;
          }
          .inst-strip__grid--oficina {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .inst-strip__col {
          padding: 1.5rem 1.35rem;
          border-radius: var(--radius-card);
          background: rgba(255, 255, 255, 0.72) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.65);
          box-shadow:
            0 2px 6px rgba(15, 41, 66, 0.06),
            0 14px 32px rgba(15, 41, 66, 0.12),
            0 32px 64px rgba(15, 41, 66, 0.08);
        }
        .inst-strip__col--oficina {
          border-color: color-mix(in srgb, var(--accent, #c59b27) 35%, rgba(255, 255, 255, 0.65));
          background:
            linear-gradient(
              160deg,
              color-mix(in srgb, #fff 88%, #dbeafe) 0%,
              rgba(255, 255, 255, 0.78) 100%
            ) !important;
        }
        .inst-strip__col:hover {
          box-shadow:
            0 8px 20px rgba(15, 41, 66, 0.1),
            0 28px 56px rgba(15, 41, 66, 0.16);
        }
        .inst-strip__col h3 {
          font-size: 1.35rem;
          margin: 0 0 0.35rem;
        }
        .inst-strip__days {
          color: var(--muted);
          margin: 0 0 1rem;
          font-size: 0.95rem;
        }
        .inst-strip__col ul {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 0.4rem;
        }
        .inst-strip__col li {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--ink);
        }
        .inst-strip__col small {
          display: block;
          margin-top: 1rem;
          color: var(--muted);
          line-height: 1.45;
          font-size: 0.82rem;
        }

        .inst-welcome {
          display: grid;
          gap: 2.5rem;
          align-items: start;
        }
        @media (min-width: 900px) {
          .inst-welcome {
            grid-template-columns: 1.05fr 0.95fr;
            gap: 3.5rem;
          }
        }
        .inst-welcome h2 {
          font-size: clamp(2.1rem, 3.6vw, 3.1rem);
          margin: 0 0 0.5rem;
        }
        .inst-welcome__name {
          color: var(--accent);
          font-weight: 600;
          margin: 0 0 1.25rem;
        }
        .inst-welcome__text p {
          max-width: 38rem;
          line-height: 1.65;
        }
        .inst-welcome__mv {
          display: grid;
          gap: 1rem;
          margin-top: 2rem;
        }
        @media (min-width: 560px) {
          .inst-welcome__mv {
            grid-template-columns: 1fr 1fr;
          }
        }
        .inst-welcome__mv :global(.glass-card) {
          padding: 1.25rem 1.15rem;
          border-radius: var(--radius-card);
        }
        .inst-welcome__mv h3 {
          margin: 0 0 0.45rem;
          font-size: 1.15rem;
        }
        .inst-welcome__mv p {
          margin: 0;
          font-size: 0.95rem;
          color: var(--muted);
        }
        .inst-welcome__photo {
          margin: 0;
          border-radius: var(--radius-card);
          overflow: hidden;
          box-shadow:
            0 1px 2px color-mix(in srgb, #0f2942 8%, transparent),
            0 22px 48px color-mix(in srgb, #0f2942 12%, transparent);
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
        .inst-sac {
          background: color-mix(in srgb, #f1f5f9 70%, transparent);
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
          border: 1px solid color-mix(in srgb, #0f2942 14%, transparent);
          background: #fff;
          color: var(--ink);
          cursor: pointer;
          font: inherit;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: transform 300ms ease-out, box-shadow 300ms ease-out;
        }
        .inst-tabs button:hover {
          transform: translateY(-1px);
        }
        .inst-tabs__pill {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: linear-gradient(135deg, #0f2942, #1a3f5f);
          z-index: -1;
        }
        .inst-tabs button.is-active {
          color: #fff;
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
          padding: 1.75rem 1.5rem;
          border-radius: var(--radius-card);
          background: rgba(255, 255, 255, 0.75) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow:
            0 2px 6px rgba(15, 41, 66, 0.06),
            0 16px 40px rgba(15, 41, 66, 0.12);
        }
        @media (min-width: 720px) {
          .inst-panel {
            grid-template-columns: 1fr auto;
            align-items: end;
            padding: 2rem 1.75rem;
          }
        }
        .inst-panel__hint {
          margin: 0.85rem 0 0;
          color: var(--muted);
          font-size: 0.9rem;
        }
        .inst-panel__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
          align-items: center;
        }
        .inst-panel__head {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-bottom: 0.65rem;
          color: var(--accent);
        }
        .inst-panel h3 {
          margin: 0;
          font-size: 1.55rem;
          color: var(--ink);
        }
        .inst-panel ul {
          padding-left: 1.1rem;
          display: grid;
          gap: 0.45rem;
          margin: 1rem 0 0;
          color: var(--muted);
        }

        .inst-pastoral {
          display: grid;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        @media (min-width: 700px) {
          .inst-pastoral {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.15rem;
          }
        }
        .inst-pastoral__card {
          padding: 1.5rem 1.35rem;
          border-radius: var(--radius-card);
          min-height: 100%;
          background: rgba(255, 255, 255, 0.72) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow:
            0 2px 6px rgba(15, 41, 66, 0.06),
            0 14px 32px rgba(15, 41, 66, 0.12);
        }
        .inst-pastoral h3 {
          font-size: 1.08rem;
          margin: 0 0 0.5rem;
          line-height: 1.25;
        }
        .inst-pastoral__meta {
          margin: 0 0 0.2rem !important;
          color: color-mix(in srgb, var(--accent) 55%, var(--muted)) !important;
          font-size: 0.7rem !important;
          font-weight: 650;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .inst-pastoral p {
          margin: 0;
          color: var(--ink);
          line-height: 1.4;
          font-size: 0.92rem;
        }
        .inst-pastoral__desc {
          margin-top: 0.5rem !important;
          color: var(--muted) !important;
          font-size: 0.88rem !important;
        }

        .inst-gal__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.9rem;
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
          border-radius: var(--radius-card);
          aspect-ratio: 4 / 3;
          box-shadow:
            0 1px 2px color-mix(in srgb, #0f2942 8%, transparent),
            0 14px 32px color-mix(in srgb, #0f2942 10%, transparent);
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
          background: color-mix(in srgb, #0f2942 72%, transparent);
          backdrop-filter: blur(8px);
          color: #fff;
          font-size: 0.72rem;
          padding: 0.3rem 0.65rem;
          border-radius: 999px;
        }

        .inst-foot {
          background: linear-gradient(160deg, #0f2942 0%, #163a58 60%, #1f4568 100%);
          color: #f8fafc;
          padding: 3.5rem var(--page-margin) 2rem;
        }
        .inst-foot h2 {
          color: inherit;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
        }
        .inst-foot a {
          color: #f5e6b8;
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
          border-radius: var(--radius-card);
          box-shadow: 0 18px 44px color-mix(in srgb, #000 35%, transparent);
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
