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
import { InfoModal } from '@/components/InfoModal'
import { HeroRotator } from '@/components/HeroRotator'
import { GaleriaCoverflow } from '@/components/GaleriaCoverflow'
import { Reveal } from '@/components/Reveal'
import { PaperGrain } from '@/components/PaperGrain'
import { useHeroParallax } from '@/hooks/useHeroParallax'
import {
  Baby,
  HeartHandshake,
  MessageCircle,
  Music2,
  Sparkles,
  Users,
  UsersRound,
} from 'lucide-react'
import type { Sacramento } from '@/data/parroquiaData'

const PASTORAL_ICONS = {
  child: Baby,
  youth: Sparkles,
  family: UsersRound,
  heart: HeartHandshake,
  music: Music2,
  rosary: Users,
} as const

const CATS: Array<GaleriaCategoria | 'Todas'> = [
  'Todas',
  'Templo',
  'Liturgia',
  'Comunidad',
  'Virgen de Lourdes',
]

export function DevocionalLayout() {
  const { identidad, horarios, sacramentos, pastorales, galeria, contacto, nav } =
    parroquia
  const [cat, setCat] = useState<(typeof CATS)[number]>('Todas')
  const [lb, setLb] = useState<{ src: string; alt: string } | null>(null)
  const [sacOpen, setSacOpen] = useState<Sacramento | null>(null)
  const [focusPastoral, setFocusPastoral] = useState<string | null>(null)

  const fotos = useMemo(() => {
    const base = galeria.slice(0, 8)
    if (cat === 'Todas') return base
    return base.filter((f) => f.categoria === cat)
  }, [galeria, cat])
  const { sectionRef: heroRef, mediaRef: heroMediaRef } = useHeroParallax(130)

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

      <section id="inicio" className="dev-hero" ref={heroRef}>
        <div className="dev-hero__media hero-parallax-media" ref={heroMediaRef}>
          <HeroRotator imgClassName="dev-hero__bg" />
        </div>
        <div className="dev-hero__veil motion-hero-veil" aria-hidden />
        <div className="dev-hero__content motion-hero-copy">
          <p className="dev-hero__anni">{identidad.aniversario}</p>
          <h2>Nuestra Señora de Lourdes, ruega por nosotros</h2>
          <p>«{identidad.lema}»</p>
          <div className="dev-hero__actions">
            <a className="btn-primary" href="#horarios">
              Tablón litúrgico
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
            <p className="dev-kicker">Celebraciones</p>
            <h2 className="dev-section-title">Tablón litúrgico</h2>
          </Reveal>
          <Reveal delay={100}>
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
                <caption>Horario de oficina</caption>
                <thead>
                  <tr>
                    <th>Atención</th>
                    <th>Días</th>
                    <th>Horas</th>
                  </tr>
                </thead>
                <tbody>
                  {horarios.oficina.map((b) => (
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

      <section id="advocacion" className="section-pad dev-advocacion">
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
          <Reveal className="dev-advocacion__copy" delay={140}>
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
          <GaleriaCoverflow
            fotos={fotos}
            onOpen={(f) => setLb({ src: f.src, alt: f.alt })}
          />
        </div>
      </section>

      <section id="sacramentos" className="section-pad dev-sac">
        <div className="container-narrow">
          <h2 className="dev-section-title">Sacramentos</h2>
          <div className="dev-sac__grid">
            {sacramentos.map((s) => (
              <article key={s.id} className="dev-card hover-reveal">
                <span className="hover-reveal__mark" aria-hidden />
                <h3>{s.nombre}</h3>
                <p>{s.descripcion}</p>
                <div className="dev-card__actions">
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setSacOpen(s)}
                  >
                    Ver requisitos
                  </button>
                  <a
                    className="btn-primary"
                    href={enlaceWhatsAppSacramento(s)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> Oficina
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="comunidad" className="section-pad dev-pastoral">
        <div className="container-narrow">
          <Reveal>
            <p className="dev-kicker">Comunidad</p>
            <h2 className="dev-section-title">Grupos pastorales</h2>
            <p className="dev-pastoral__lead">
              Señala un grupo para ponerlo en foco. Contraste vivo, como la
              comunidad que late en la parroquia.
            </p>
          </Reveal>
          <div
            className={`dev-pastoral__stage${focusPastoral ? ' is-focusing' : ''}`}
          >
            {pastorales.map((p, i) => {
              const Icon = PASTORAL_ICONS[p.icono]
              const on = focusPastoral === p.id
              return (
                <Reveal key={p.id} delay={Math.min(i * 40, 360)} variant="scale">
                  <article
                    className={`dev-pastoral__card${on ? ' is-in-focus' : ''}`}
                    tabIndex={0}
                    onMouseEnter={() => setFocusPastoral(p.id)}
                    onMouseLeave={() => setFocusPastoral(null)}
                    onFocus={() => setFocusPastoral(p.id)}
                    onBlur={() => setFocusPastoral(null)}
                  >
                    <span className="dev-pastoral__glow" aria-hidden />
                    <span className="dev-pastoral__icon" aria-hidden>
                      <Icon size={22} strokeWidth={1.85} />
                    </span>
                    <h3>{p.nombre}</h3>
                    <p className="dev-pastoral__meta">Coordinación</p>
                    <p className="dev-pastoral__who">{p.encargado}</p>
                    {p.descripcion ? (
                      <p className="dev-pastoral__desc">{p.descripcion}</p>
                    ) : null}
                  </article>
                </Reveal>
              )
            })}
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
            {contacto.telefono}
            <br />
            <strong>Horario de oficina:</strong> {contacto.horarioOficina}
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
      <InfoModal
        open={!!sacOpen}
        onClose={() => setSacOpen(null)}
        tone="dev"
        title={sacOpen?.nombre ?? ''}
        description={sacOpen?.descripcion}
        items={sacOpen?.requisitos}
        secciones={sacOpen?.secciones}
        notas={sacOpen?.notas}
        ctaHref={sacOpen ? enlaceWhatsAppSacramento(sacOpen) : undefined}
        ctaLabel="Escribir a la oficina"
      />

      <style jsx>{`
        .dev-kicker {
          text-align: center;
          margin: 0 0 0.4rem;
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent);
        }
        .dev-head {
          text-align: center;
          padding: 2.25rem var(--page-margin) 1.35rem;
        }
        .dev-head__logo {
          width: 108px;
          height: 108px;
          object-fit: cover;
          margin: 0 auto 1rem;
          border: 1px solid var(--accent);
          padding: 5px;
          background: var(--surface);
          box-shadow: 0 12px 28px color-mix(in srgb, #c59b27 16%, transparent);
        }
        .dev-head__title {
          font-size: clamp(2.3rem, 5.2vw, 3.6rem);
          margin: 0;
        }
        .dev-head__meta {
          color: var(--muted);
          margin: 0.4rem 0 1rem;
          font-size: 0.95rem;
        }
        .dev-head__rule {
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--accent),
            transparent
          );
          margin: 0.9rem auto;
          max-width: 18rem;
        }
        .dev-head__nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.35rem 1.2rem;
          font-size: 0.95rem;
        }
        .dev-head__nav a {
          color: var(--ink);
          text-decoration: none;
          min-height: var(--touch-min);
          display: inline-flex;
          align-items: center;
          border-bottom: 1px solid transparent;
          transition: border-color 420ms ease-out, color 420ms ease-out;
        }
        .dev-head__nav a:hover {
          border-bottom-color: var(--accent);
          color: #152a4a;
        }

        .dev-hero {
          position: relative;
          width: 100%;
          min-height: min(92vh, 880px);
          display: grid;
          place-items: end center;
          overflow: hidden;
        }
        .dev-hero__content {
          position: relative;
          z-index: 1;
          text-align: center;
          color: #faf7f2;
          padding: 3.5rem var(--page-margin) 4.25rem;
          max-width: 54rem;
          width: 100%;
        }
        .dev-hero__anni {
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-size: 0.78rem;
          color: #e8c96a;
          margin: 0 0 0.9rem;
        }
        .dev-hero h2 {
          font-size: clamp(2.4rem, 6vw, 4.4rem);
          margin: 0 0 0.9rem;
          color: inherit;
          text-shadow: 0 16px 40px color-mix(in srgb, #000 40%, transparent);
        }
        .dev-hero__content > p {
          font-size: clamp(1.15rem, 2.1vw, 1.4rem);
          margin: 0;
          font-style: italic;
        }
        .dev-hero__actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 1.85rem;
        }
        .dev-hero .btn-ghost {
          border-color: color-mix(in srgb, #faf7f2 45%, transparent);
          color: #faf7f2;
          border-radius: 0.2rem;
        }

        .dev-section-title {
          text-align: center;
          font-size: clamp(2.1rem, 3.8vw, 3.1rem);
          margin: 0 0 1.85rem;
        }
        .dev-board {
          display: grid;
          gap: 1.75rem;
          overflow-x: auto;
          padding: clamp(1.35rem, 3vw, 2.1rem);
          background: rgba(255, 250, 243, 0.9);
          border: 1px solid #c59b27;
          box-shadow:
            0 2px 8px rgba(27, 54, 93, 0.08),
            0 24px 52px rgba(197, 155, 39, 0.22),
            0 40px 80px rgba(27, 54, 93, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }
        .dev-board table {
          width: 100%;
          border-collapse: collapse;
          font-size: clamp(1.05rem, 1.45vw, 1.22rem);
        }
        .dev-board caption {
          font-family: var(--font-display);
          font-size: clamp(1.55rem, 2.6vw, 2.05rem);
          padding: 0.95rem 1.1rem;
          text-align: left;
          background: linear-gradient(135deg, #1b365d 0%, #2a4f82 65%, #c59b27 160%);
          color: #faf7f2;
          border: 1px solid color-mix(in srgb, var(--accent) 70%, transparent);
          caption-side: top;
        }
        .dev-board th,
        .dev-board td {
          padding: 1.15rem 0.85rem;
          border-bottom: 1px solid color-mix(in srgb, var(--accent) 38%, transparent);
          text-align: left;
          vertical-align: top;
          line-height: 1.5;
        }
        .dev-board tr:last-child td {
          border-bottom: 0;
        }
        .dev-board th {
          font-size: 0.74rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
          font-weight: 600;
        }
        .dev-board td:last-child {
          color: #152a4a;
          font-weight: 600;
        }

        .dev-advocacion {
          background: color-mix(in srgb, #fffaf3 75%, transparent);
          border-top: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
          border-bottom: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
        }
        .dev-advocacion__inner {
          display: grid;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 900px) {
          .dev-advocacion__inner {
            grid-template-columns: 1fr 1.05fr;
            gap: 3.5rem;
          }
        }
        .dev-advocacion__figure {
          margin: 0;
        }
        .dev-advocacion__photo {
          width: 100%;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          object-position: center 30%;
          display: block;
          border: 1px solid var(--accent);
          padding: 8px;
          background: var(--bg);
          box-shadow: 0 20px 48px color-mix(in srgb, #c59b27 18%, transparent);
          transition: transform 420ms ease-out, box-shadow 420ms ease-out;
        }
        .dev-advocacion__figure:hover .dev-advocacion__photo {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 28px 56px color-mix(in srgb, #c59b27 24%, transparent);
        }
        .dev-advocacion__figure figcaption {
          margin-top: 0.9rem;
          text-align: center;
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--ink);
        }
        .dev-advocacion__copy {
          padding: clamp(1.4rem, 3vw, 2.2rem);
          border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
          background: color-mix(in srgb, #fffaf3 90%, transparent);
          box-shadow: 0 16px 40px color-mix(in srgb, #1b365d 8%, transparent);
        }
        .dev-advocacion__copy h2 {
          margin-top: 0;
          font-size: clamp(2.1rem, 3.4vw, 3rem);
        }
        .dev-advocacion__copy > p {
          font-size: 1.08rem;
          line-height: 1.7;
        }
        .dev-advocacion__copy blockquote {
          margin: 1.75rem 0 0;
          padding: 1rem 0 0 1.15rem;
          border-left: 2px solid var(--accent);
          font-style: italic;
          font-size: 1.08rem;
        }
        .dev-advocacion__copy blockquote footer {
          margin-top: 0.85rem;
          font-style: normal;
          color: var(--muted);
          font-size: 0.95rem;
        }

        .dev-filters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.45rem;
          margin-bottom: 1.35rem;
        }
        .dev-filters button {
          min-height: var(--touch-min);
          padding: 0.4rem 0.95rem;
          border: 1px solid var(--accent);
          background: transparent;
          color: var(--ink);
          border-radius: 0;
          cursor: pointer;
          font: inherit;
          font-size: 0.88rem;
          transition:
            background 420ms ease-out,
            color 420ms ease-out,
            transform 420ms ease-out;
        }
        .dev-filters button:hover {
          transform: translateY(-1px);
        }
        .dev-filters button.is-active {
          background: var(--field);
          color: var(--field-ink);
          border-color: var(--field);
        }
        .dev-retablo {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }
        @media (min-width: 800px) {
          .dev-retablo {
            grid-template-columns: repeat(4, 1fr);
            gap: 0.95rem;
          }
        }
        .dev-retablo button {
          border: 1px solid color-mix(in srgb, var(--accent) 50%, transparent);
          padding: 5px;
          background: var(--surface);
          cursor: zoom-in;
          overflow: hidden;
          transition: transform 420ms ease-out, box-shadow 420ms ease-out;
          box-shadow: 0 10px 26px color-mix(in srgb, #1b365d 8%, transparent);
        }
        .dev-retablo button:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow:
            0 16px 36px color-mix(in srgb, #1b365d 10%, transparent),
            0 0 24px color-mix(in srgb, #c59b27 18%, transparent);
        }
        .dev-retablo img,
        .dev-retablo :global(.img-fallback) {
          width: 100%;
          aspect-ratio: 4/5;
          object-fit: cover;
          display: block;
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
          padding: 1.55rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          background: rgba(255, 250, 243, 0.92);
          border: 1px solid rgba(197, 155, 39, 0.55);
          box-shadow:
            0 2px 6px rgba(27, 54, 93, 0.06),
            0 16px 36px rgba(197, 155, 39, 0.16),
            0 32px 64px rgba(27, 54, 93, 0.08);
        }
        .dev-card h3 {
          margin: 0;
          font-size: 1.5rem;
        }
        .dev-card p {
          margin: 0;
          flex: 1;
          color: var(--muted);
          line-height: 1.55;
        }
        .dev-card__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
        }
        .dev-card .btn-ghost {
          border-radius: 0.2rem;
          border-color: rgba(197, 155, 39, 0.55);
        }

        .dev-pastoral {
          position: relative;
          background:
            radial-gradient(ellipse 80% 60% at 20% 0%, rgba(197, 155, 39, 0.18), transparent 55%),
            radial-gradient(ellipse 70% 50% at 90% 30%, rgba(56, 189, 248, 0.12), transparent 50%),
            linear-gradient(180deg, #0f2744 0%, #1b365d 42%, #152a4a 100%);
          color: #faf7f2;
          overflow: hidden;
        }
        .dev-pastoral .dev-kicker {
          color: #fcd34d;
        }
        .dev-pastoral .dev-section-title {
          color: #fffaf3;
        }
        .dev-pastoral__lead {
          max-width: 36rem;
          margin: -0.5rem auto 1.75rem;
          text-align: center;
          color: color-mix(in srgb, #fffaf3 72%, transparent);
          font-size: 1.02rem;
          line-height: 1.55;
        }
        .dev-pastoral__stage {
          display: grid;
          gap: 0.85rem;
          transition: filter 420ms ease;
        }
        @media (min-width: 640px) {
          .dev-pastoral__stage {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 960px) {
          .dev-pastoral__stage {
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
          }
        }
        .dev-pastoral__stage.is-focusing .dev-pastoral__card:not(.is-in-focus) {
          filter: saturate(0.5) brightness(0.7);
          opacity: 0.48;
          transform: scale(0.985);
        }
        .dev-pastoral__stage.is-focusing .dev-pastoral__card.is-in-focus {
          opacity: 1;
          filter: none;
          z-index: 2;
        }
        .dev-pastoral__card {
          position: relative;
          isolation: isolate;
          min-height: 100%;
          padding: 1.25rem 1.2rem 1.35rem;
          border-radius: 1.15rem;
          border: 1px solid color-mix(in srgb, #fcd34d 28%, transparent);
          background:
            linear-gradient(
              155deg,
              color-mix(in srgb, #fff 12%, transparent) 0%,
              color-mix(in srgb, #0ea5e9 10%, transparent) 48%,
              color-mix(in srgb, #c59b27 14%, transparent) 100%
            );
          backdrop-filter: blur(14px) saturate(1.2);
          -webkit-backdrop-filter: blur(14px) saturate(1.2);
          box-shadow:
            0 1px 0 color-mix(in srgb, #fff 18%, transparent) inset,
            0 18px 40px color-mix(in srgb, #000 28%, transparent);
          cursor: default;
          outline: none;
          transition:
            transform 380ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 380ms ease,
            box-shadow 380ms ease,
            background 380ms ease;
        }
        .dev-pastoral__card:hover,
        .dev-pastoral__card:focus-visible,
        .dev-pastoral__card.is-in-focus {
          transform: translateY(-6px) scale(1.03);
          border-color: #fcd34d;
          background:
            linear-gradient(
              155deg,
              color-mix(in srgb, #fff 22%, transparent) 0%,
              color-mix(in srgb, #38bdf8 22%, transparent) 45%,
              color-mix(in srgb, #f59e0b 28%, transparent) 100%
            );
          box-shadow:
            0 0 0 1px color-mix(in srgb, #fcd34d 55%, transparent),
            0 0 36px color-mix(in srgb, #38bdf8 45%, transparent),
            0 0 48px color-mix(in srgb, #f59e0b 35%, transparent),
            0 28px 56px color-mix(in srgb, #000 35%, transparent);
        }
        .dev-pastoral__glow {
          position: absolute;
          inset: -40% -20% auto;
          height: 70%;
          background: radial-gradient(
            circle at 50% 40%,
            color-mix(in srgb, #38bdf8 45%, transparent),
            transparent 68%
          );
          opacity: 0;
          pointer-events: none;
          z-index: -1;
          transition: opacity 380ms ease;
        }
        .dev-pastoral__card.is-in-focus .dev-pastoral__glow,
        .dev-pastoral__card:hover .dev-pastoral__glow,
        .dev-pastoral__card:focus-visible .dev-pastoral__glow {
          opacity: 1;
        }
        .dev-pastoral__icon {
          display: grid;
          place-items: center;
          width: 2.75rem;
          height: 2.75rem;
          margin-bottom: 0.85rem;
          border-radius: 0.85rem;
          background: color-mix(in srgb, #fcd34d 22%, transparent);
          color: #fde68a;
          transition: transform 380ms ease, background 380ms ease, color 380ms ease;
        }
        .dev-pastoral__card.is-in-focus .dev-pastoral__icon,
        .dev-pastoral__card:hover .dev-pastoral__icon {
          transform: scale(1.08) rotate(-4deg);
          background: color-mix(in srgb, #fff 88%, #38bdf8);
          color: #0c4a6e;
        }
        .dev-pastoral__card h3 {
          margin: 0 0 0.45rem;
          font-size: 1.12rem;
          color: #fffaf3;
          line-height: 1.25;
        }
        .dev-pastoral__meta {
          margin: 0 0 0.2rem;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-weight: 700;
          color: #fcd34d;
        }
        .dev-pastoral__who {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.4;
          color: color-mix(in srgb, #fffaf3 92%, transparent);
        }
        .dev-pastoral__desc {
          margin: 0.55rem 0 0;
          font-size: 0.88rem;
          color: color-mix(in srgb, #fffaf3 70%, transparent);
        }
        @media (prefers-reduced-motion: reduce) {
          .dev-pastoral__card,
          .dev-pastoral__icon,
          .dev-pastoral__glow {
            transition: none;
          }
          .dev-pastoral__card:hover,
          .dev-pastoral__card:focus-visible,
          .dev-pastoral__card.is-in-focus {
            transform: none;
          }
        }

        .dev-foot {
          background: linear-gradient(165deg, #1b365d 0%, #243f6a 55%, #8a7020 160%);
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
          border-radius: 0.2rem;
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
