'use client'

import { useState } from 'react'
import {
  enlaceWhatsAppGeneral,
  enlaceWhatsAppSacramento,
  parroquia,
} from '@/data/parroquiaData'
import { SafeImage } from '@/components/SafeImage'
import { Lightbox } from '@/components/Lightbox'
import { Church, Clock, MapPin, MessageCircle, Phone } from 'lucide-react'

export function InstitucionalLayout() {
  const { identidad, horarios, sacramentos, pastorales, galeria, contacto, nav } =
    parroquia
  const [tab, setTab] = useState(sacramentos[0]?.id ?? 'bautizo')
  const activo = sacramentos.find((s) => s.id === tab) ?? sacramentos[0]
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null)
  const visibles = galeria.slice(0, 8)

  return (
    <div className="inst">
      <header className="inst-nav">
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
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn-primary inst-nav__cta" href="#ubicacion">
          Soy nuevo / Visítanos
        </a>
      </header>

      <section id="inicio" className="inst-hero">
        <div className="inst-hero__copy">
          <p className="inst-hero__eyebrow motif-dot">{identidad.aniversario}</p>
          <h1>
            {identidad.nombre}
            <span className="inst-hero__city">
              {identidad.ciudad}, {identidad.estado}
            </span>
          </h1>
          <p className="inst-hero__lema">«{identidad.lema}»</p>
          <p className="inst-hero__lead">{identidad.bienvenidaParroco}</p>
          <div className="inst-hero__actions">
            <a className="btn-primary" href="#horarios">
              <Clock size={18} /> Horarios de Misa
            </a>
            <a className="btn-ghost" href={enlaceWhatsAppGeneral()} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Contactar notaría
            </a>
          </div>
        </div>
        <div className="inst-hero__media">
          <div className="inst-hero__motif" aria-hidden />
          <SafeImage
            src="/images/hero-exterior.jpeg"
            alt="Fachada del templo y gruta de Lourdes al atardecer"
            className="inst-hero__photo"
            width={900}
            height={900}
            priority
          />
        </div>
      </section>

      <section id="horarios" className="inst-strip" aria-label="Horarios destacados">
        <div className="container-narrow inst-strip__grid">
          {horarios.misas.map((b) => (
            <article key={b.titulo} className="inst-strip__card">
              <Church size={20} strokeWidth={1.75} />
              <h2>{b.titulo}</h2>
              <p>{b.dias}</p>
              <ul>
                {b.horas.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="bienvenida" className="section-pad">
        <div className="container-narrow inst-welcome">
          <div>
            <h2>Bienvenida del párroco</h2>
            <p className="inst-welcome__name">{identidad.parroco}</p>
            <p>{identidad.bienvenidaParroco}</p>
            <p>{identidad.historia}</p>
          </div>
          <aside className="inst-welcome__aside">
            <h3>Misión</h3>
            <p>{identidad.mision}</p>
            <h3>Visión</h3>
            <p>{identidad.vision}</p>
          </aside>
        </div>
      </section>

      <section id="sacramentos" className="section-pad inst-sac">
        <div className="container-narrow">
          <h2>Sacramentos y servicios</h2>
          <p className="inst-lead">
            Requisitos claros y contacto directo con la oficina parroquial.
          </p>
          <div className="inst-tabs" role="tablist">
            {sacramentos.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={tab === s.id}
                className={tab === s.id ? 'is-active' : undefined}
                onClick={() => setTab(s.id)}
              >
                {s.nombre}
              </button>
            ))}
          </div>
          {activo && (
            <article className="inst-panel">
              <div>
                <h3>{activo.nombre}</h3>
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
            </article>
          )}
        </div>
      </section>

      <section id="comunidad" className="section-pad">
        <div className="container-narrow">
          <h2>Vida pastoral</h2>
          <div className="inst-pastoral">
            {pastorales.map((p) => (
              <article key={p.id}>
                <h3 className="motif-dot">{p.nombre}</h3>
                <p>{p.descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="section-pad inst-gal">
        <div className="container-narrow">
          <h2>Galería</h2>
          <div className="inst-gal__grid">
            {visibles.map((f) => (
              <button
                key={f.id}
                type="button"
                className="inst-gal__item"
                onClick={() => setLb({ src: f.src, alt: f.alt })}
              >
                <SafeImage src={f.src} alt={f.alt} width={480} height={480} />
                <span>{f.categoria}</span>
              </button>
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
            <a className="btn-primary" href={contacto.mapsUrl} target="_blank" rel="noreferrer">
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
          padding: 1rem var(--page-margin);
          position: sticky;
          top: 0;
          z-index: 40;
          background: color-mix(in srgb, var(--bg) 92%, transparent);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid color-mix(in srgb, var(--ink) 8%, transparent);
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
            grid-template-columns: 1.05fr 0.95fr;
            gap: 3rem;
            min-height: min(88vh, 820px);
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
        .inst-hero h1 {
          font-size: clamp(2.4rem, 5.5vw, 4.4rem);
          margin: 0;
        }
        .inst-hero__city {
          display: block;
          margin-top: 0.35rem;
          font-size: clamp(1.1rem, 2vw, 1.5rem);
          color: var(--muted);
          font-family: var(--font-body);
          font-weight: 500;
          letter-spacing: 0;
        }
        .inst-hero__lema {
          font-family: var(--font-display);
          font-size: clamp(1.25rem, 2vw, 1.6rem);
          color: var(--accent);
          margin: 1.25rem 0;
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
          position: relative;
          justify-self: center;
          width: min(100%, 520px);
        }
        .inst-hero__motif {
          position: absolute;
          inset: -8% -12% auto auto;
          width: min(70vw, 420px);
          aspect-ratio: 1;
          border-radius: 50%;
          background: color-mix(in srgb, var(--accent) 22%, var(--surface));
          z-index: 0;
        }
        .inst-hero__photo {
          position: relative;
          z-index: 1;
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border-radius: 50%;
          border: 10px solid var(--bg);
        }
        .inst-strip {
          background: var(--field);
          color: var(--field-ink);
          padding: 2rem var(--page-margin);
        }
        .inst-strip__grid {
          display: grid;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .inst-strip__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .inst-strip__card h2 {
          font-size: 1.35rem;
          margin: 0.5rem 0 0.25rem;
          color: inherit;
        }
        .inst-strip__card p {
          opacity: 0.75;
          margin: 0 0 0.75rem;
          font-size: 0.9rem;
        }
        .inst-strip__card ul {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem 0.85rem;
          font-weight: 600;
        }
        .inst-welcome {
          display: grid;
          gap: 2rem;
        }
        @media (min-width: 860px) {
          .inst-welcome {
            grid-template-columns: 1.4fr 0.8fr;
            gap: 3rem;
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
          background: var(--surface);
          padding: 1.75rem;
          border-radius: 1.25rem;
        }
        .inst-welcome__aside h3 {
          margin: 0 0 0.5rem;
          font-size: 1.35rem;
        }
        .inst-welcome__aside h3 + p + h3 {
          margin-top: 1.5rem;
        }
        .inst-lead {
          color: var(--muted);
          max-width: 36rem;
          font-size: 1.05rem;
        }
        .inst-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin: 1.75rem 0 1rem;
        }
        .inst-tabs button {
          min-height: var(--touch-min);
          padding: 0.55rem 1rem;
          border-radius: 999px;
          border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent);
          background: transparent;
          color: var(--ink);
          cursor: pointer;
          font: inherit;
          font-size: 0.92rem;
        }
        .inst-tabs button.is-active {
          background: var(--field);
          color: var(--field-ink);
          border-color: transparent;
        }
        .inst-panel {
          display: grid;
          gap: 1.5rem;
          background: var(--surface);
          padding: 1.75rem;
          border-radius: 1.25rem;
        }
        @media (min-width: 720px) {
          .inst-panel {
            grid-template-columns: 1fr auto;
            align-items: end;
          }
        }
        .inst-panel ul {
          padding-left: 0;
          list-style: none;
          display: grid;
          gap: 0.45rem;
        }
        .inst-pastoral {
          display: grid;
          gap: 1.25rem;
          margin-top: 1.5rem;
        }
        @media (min-width: 700px) {
          .inst-pastoral {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .inst-pastoral article {
          padding: 1.25rem 0;
          border-top: 1px solid color-mix(in srgb, var(--ink) 10%, transparent);
        }
        .inst-pastoral h3 {
          font-size: 1.25rem;
          margin: 0 0 0.4rem;
        }
        .inst-gal {
          background: var(--surface);
        }
        .inst-gal__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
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
          border-radius: 50%;
          aspect-ratio: 1;
        }
        .inst-gal__item img,
        .inst-gal__item :global(.img-fallback) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .inst-gal__item span {
          position: absolute;
          left: 50%;
          bottom: 12%;
          transform: translateX(-50%);
          background: color-mix(in srgb, #0f2942 75%, transparent);
          color: #fff;
          font-size: 0.7rem;
          padding: 0.25rem 0.55rem;
          border-radius: 999px;
          white-space: nowrap;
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
