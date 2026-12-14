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
        <div className="inst-hero__bleed">
          <SafeImage
            src="/images/clean/hero-templo-fachada.jpg"
            alt="Fachada del templo y gruta de Lourdes al atardecer"
            className="inst-hero__photo motion-hero-photo"
            width={1400}
            height={1050}
            priority
          />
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
              <MessageCircle size={18} /> Contactar notaría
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
              <Reveal key={b.titulo} as="article" className="inst-strip__col lift-card" delay={i * 70}>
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
              <div>
                <h3>Misión</h3>
                <p>{identidad.mision}</p>
              </div>
              <div>
                <h3>Visión</h3>
                <p>{identidad.vision}</p>
              </div>
            </div>
          </Reveal>
          <Reveal as="figure" className="inst-welcome__photo" delay={120}>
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
              Requisitos claros y contacto directo con la notaría.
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
                  <SacIcon size={22} aria-hidden />
                  <h3>{activo.nombre}</h3>
                </div>
                <p>{activo.descripcion}</p>
                <ul>
                  {activo.requisitos.map((r) => (
                    <li key={r}>{r}</li>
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
            <p className="inst-kicker">Comunidad</p>
            <h2>Vida pastoral</h2>
          </Reveal>
          <div className="inst-pastoral">
            {pastorales.map((p, i) => (
              <Reveal
                key={p.id}
                as="article"
                className="inst-pastoral__card glass-card lift-card"
                delay={i * 70}
              >
                <h3>{p.nombre}</h3>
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
          background: var(--field);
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

        .inst-kicker {
          margin: 0 0 0.4rem;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
        }

        .inst-hero {
          position: relative;
          min-height: min(88vh, 820px);
          display: grid;
          align-items: end;
          overflow: hidden;
          color: #f8fafc;
        }
        .inst-hero__bleed {
          position: absolute;
          inset: 0;
        }
        .inst-hero__photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          display: block;
        }
        .inst-hero__scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            color-mix(in srgb, #0b1c33 28%, transparent) 0%,
            color-mix(in srgb, #0b1c33 18%, transparent) 38%,
            color-mix(in srgb, #0b1c33 78%, transparent) 100%
          );
        }
        .inst-hero__copy {
          position: relative;
          z-index: 1;
          padding: clamp(3rem, 8vw, 5.5rem) var(--page-margin) clamp(2.5rem, 6vw, 4rem);
          max-width: 44rem;
        }
        .inst-hero__eyebrow {
          color: #f5e6b8;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin: 0 0 0.85rem;
        }
        .inst-hero h1 {
          font-size: clamp(2.75rem, 7vw, 5.2rem);
          margin: 0;
          color: #fff;
          text-wrap: balance;
          letter-spacing: -0.03em;
        }
        .inst-hero__city {
          margin: 0.65rem 0 0;
          font-size: clamp(1.05rem, 2vw, 1.3rem);
          color: color-mix(in srgb, #fff 78%, transparent);
          font-family: var(--font-body);
          font-weight: 500;
        }
        .inst-hero__lema {
          font-family: var(--font-display);
          font-size: clamp(1.25rem, 2.2vw, 1.65rem);
          color: #f5e6b8;
          margin: 1.1rem 0 1.6rem;
        }
        .inst-hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .inst-strip {
          background: var(--bg);
          padding: clamp(3rem, 6vw, 5rem) var(--page-margin);
          border-top: 1px solid color-mix(in srgb, var(--ink) 8%, transparent);
        }
        .inst-strip__title {
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          margin: 0 0 2rem;
        }
        .inst-strip__grid {
          display: grid;
          gap: 2rem 0;
          border-top: 1px solid color-mix(in srgb, var(--ink) 12%, transparent);
        }
        @media (min-width: 768px) {
          .inst-strip__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .inst-strip__col {
          padding: 1.35rem 1.15rem;
          border-radius: 1.1rem;
          background: color-mix(in srgb, #fff 72%, transparent);
          border: 1px solid color-mix(in srgb, #fff 50%, transparent);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow:
            0 1px 2px color-mix(in srgb, var(--ink) 5%, transparent),
            0 10px 24px color-mix(in srgb, var(--ink) 6%, transparent);
        }
        .inst-strip__col:hover {
          box-shadow:
            0 4px 12px color-mix(in srgb, var(--ink) 8%, transparent),
            0 20px 40px color-mix(in srgb, var(--ink) 10%, transparent);
        }
        @media (min-width: 768px) {
          .inst-strip__grid {
            gap: 1rem;
            border-top: 0;
          }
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
          gap: 0.35rem;
        }
        .inst-strip__col li {
          font-family: var(--font-label);
          font-size: 1.35rem;
          font-weight: 500;
          letter-spacing: 0.02em;
          line-height: 1.25;
          font-variant-numeric: tabular-nums;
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
          font-size: clamp(2rem, 3.5vw, 3rem);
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
          color: color-mix(in srgb, var(--ink) 88%, transparent);
        }
        .inst-welcome__mv {
          display: grid;
          gap: 1.5rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid color-mix(in srgb, var(--ink) 12%, transparent);
        }
        @media (min-width: 560px) {
          .inst-welcome__mv {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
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
        }
        .inst-welcome__img {
          width: 100%;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          object-position: center 30%;
          display: block;
        }
        .inst-welcome__photo :global(img),
        .inst-welcome__photo :global(.img-fallback) {
          width: 100%;
          aspect-ratio: 4 / 3;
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
          padding: 1.75rem 1.5rem;
          border-radius: 1.25rem;
          margin-top: 0.5rem;
        }
        @media (min-width: 720px) {
          .inst-panel {
            grid-template-columns: 1fr auto;
            align-items: end;
            padding: 2rem 1.75rem;
          }
        }
        .inst-panel__head {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-bottom: 0.65rem;
          color: var(--field);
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
          border-radius: 1.25rem;
          min-height: 100%;
        }
        .inst-pastoral h3 {
          font-size: 1.2rem;
          margin: 0 0 0.45rem;
        }
        .inst-pastoral p {
          margin: 0;
          color: var(--muted);
          line-height: 1.55;
          font-size: 0.95rem;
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
            0 12px 28px color-mix(in srgb, var(--ink) 8%, transparent);
          transition:
            transform 300ms ease-out,
            box-shadow 300ms ease-out;
        }
        .inst-gal__item:hover {
          transform: translateY(-4px) scale(1.015);
          box-shadow:
            0 4px 12px color-mix(in srgb, var(--ink) 10%, transparent),
            0 22px 44px color-mix(in srgb, var(--ink) 14%, transparent);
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
          box-shadow: 0 16px 40px color-mix(in srgb, #000 28%, transparent);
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
