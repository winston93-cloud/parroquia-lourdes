/** Tres planos del hero (templo / Virgen-altar / comunidad). */
export const HERO_SLIDES = [
  {
    src: '/images/clean/hero-templo-fachada.jpg',
    alt: 'Fachada del templo y gruta de Lourdes',
    objectPosition: 'center 35%',
  },
  {
    src: '/images/clean/hero-altar.jpg',
    alt: 'Altar y atmósfera litúrgica del templo',
    objectPosition: 'center 40%',
  },
  {
    src: '/images/galeria/foto-02.jpg',
    alt: 'Comunidad parroquial en celebración',
    // La niña-Virgen queda casi al borde superior: anclar arriba.
    objectPosition: 'center top',
  },
] as const
