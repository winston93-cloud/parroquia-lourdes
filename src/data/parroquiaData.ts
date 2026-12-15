/** Single Source of Truth — Parroquia Nuestra Señora de Lourdes (Ciudad Madero / Tampico). */

export type GaleriaCategoria = 'Templo' | 'Liturgia' | 'Comunidad' | 'Virgen de Lourdes'

export interface Identidad {
  nombre: string
  nombreCorto: string
  diocesis: string
  ciudad: string
  estado: string
  logo: string
  lema: string
  aniversario: string
  parroco: string
  bienvenidaParroco: string
  historia: string
  mision: string
  vision: string
}

export interface HorarioBloque {
  titulo: string
  dias: string
  horas: string[]
  nota?: string
}

export interface Horarios {
  misas: HorarioBloque[]
  confesiones: HorarioBloque
  horaSanta: HorarioBloque
}

export interface Sacramento {
  id: string
  nombre: string
  descripcion: string
  requisitos: string[]
  whatsappText: string
}

export interface Pastoral {
  id: string
  nombre: string
  /** Coordinación / encargados del grupo (dato parroquial). */
  encargado: string
  descripcion?: string
  icono: 'child' | 'youth' | 'family' | 'heart' | 'music' | 'rosary'
}

export interface FotoGaleria {
  id: string
  src: string
  alt: string
  categoria: GaleriaCategoria
}

export interface Contacto {
  direccion: string
  colonia: string
  cp: string
  ciudad: string
  estado: string
  telefono: string
  telefonoWa: string
  email: string
  horarioNotaria: string
  facebook: string
  facebookLabel: string
  mapsUrl: string
  mapsEmbed: string
  lat: number
  lng: number
}

export interface ParroquiaData {
  identidad: Identidad
  horarios: Horarios
  sacramentos: Sacramento[]
  pastorales: Pastoral[]
  galeria: FotoGaleria[]
  contacto: Contacto
  nav: { href: string; label: string }[]
}

const waBase = (text: string) =>
  `https://wa.me/5218332131903?text=${encodeURIComponent(text)}`

export function enlaceWhatsAppSacramento(s: Sacramento): string {
  return waBase(s.whatsappText)
}

export function enlaceWhatsAppGeneral(mensaje?: string): string {
  return waBase(
    mensaje ??
      'Hola, escribo desde la página web de la Parroquia Nuestra Señora de Lourdes. Deseo información.'
  )
}

export const parroquia: ParroquiaData = {
  identidad: {
    nombre: 'Parroquia de Nuestra Señora de Lourdes',
    nombreCorto: 'Nuestra Señora de Lourdes',
    diocesis: 'Diócesis de Tampico',
    ciudad: 'Ciudad Madero',
    estado: 'Tamaulipas',
    logo: '/images/logo-lourdes.jpeg',
    lema: 'Un lugar de fe, esperanza y amor.',
    aniversario: '60 años de dedicación',
    parroco: 'Pbro. Juan Miguel Bautista Gómez',
    bienvenidaParroco:
      'Bienvenidos a nuestra casa parroquial. Aquí la Virgen de Lourdes nos acoge con su mirada maternal: ven a orar, a celebrar y a servir. Seas vecino de toda la vida o visitante por primera vez, esta es tu parroquia.',
    historia:
      'En la colonia Petrolera, entre palmeras y el calor del puerto, nuestra parroquia ha acompañado a generaciones de familias. El templo, con su fachada en “A”, el nicho circular de la Virgen y la gruta de Lourdes, es signo vivo de una comunidad que ya cumple seis décadas de dedicación: fe sencilla, fiestas grandes y puertas abiertas.',
    mision:
      'Anunciar el Evangelio, celebrar los sacramentos y formar discípulos que sirvan a los más necesitados, bajo la protección de Nuestra Señora de Lourdes.',
    vision:
      'Ser una parroquia viva, cercana y misionera, donde cada persona encuentre un hogar de fe, esperanza y amor en la Diócesis de Tampico.',
  },

  horarios: {
    misas: [
      {
        titulo: 'Entre semana',
        dias: 'Lunes a viernes',
        horas: ['09:00', '18:00', '19:00 / 20:00 según el día'],
        nota: 'Confirma el horario del día en oficina o redes; algunos días varían.',
      },
      {
        titulo: 'Sábado (precepto)',
        dias: 'Sábado',
        horas: ['09:00', '18:00', '19:00'],
        nota: 'Las de 18:00 y 19:00 cumplen el precepto dominical.',
      },
      {
        titulo: 'Domingo',
        dias: 'Domingo',
        horas: ['08:00', '09:00', '10:00', '10:30', '12:00', '18:00', '19:00', '19:30'],
        nota: '10:00 con niños · 18:00 juvenil (según calendario pastoral).',
      },
    ],
    confesiones: {
      titulo: 'Confesiones',
      dias: 'Viernes y antes de las misas de precepto',
      horas: ['10:00', '12:00', 'Antes de misa (solicitar al sacerdote)'],
      nota: 'También se atiende con cita en notaría parroquial.',
    },
    horaSanta: {
      titulo: 'Hora Santa / Exposición del Santísimo',
      dias: 'Según calendario litúrgico (avisos en templo y Facebook)',
      horas: ['Consultar cartelera semanal'],
      nota: 'Especialmente en Adviento, Cuaresma y primeras semanas del mes.',
    },
  },

  sacramentos: [
    {
      id: 'bautizo',
      nombre: 'Bautizos',
      descripcion:
        'El primer sacramento de la vida cristiana. Celebramos el bautismo de niños y adultos con preparación previa.',
      requisitos: [
        'Acta de nacimiento del bautizando',
        'Plática prebautismal de padres y padrinos',
        'Padrinos católicos practicantes',
        'Solicitar fecha con anticipación en notaría',
      ],
      whatsappText:
        'Hola, deseo información para Bautizo en la Parroquia Nuestra Señora de Lourdes.',
    },
    {
      id: 'comunion',
      nombre: 'Primera Comunión',
      descripcion:
        'Preparación catequética para que los niños reciban por primera vez el Cuerpo de Cristo.',
      requisitos: [
        'Inscripción en catequesis parroquial',
        'Acta de bautismo',
        'Asistencia regular a clases y misas',
        'Participación de los padres en reuniones',
      ],
      whatsappText:
        'Hola, deseo información sobre Primera Comunión en Nuestra Señora de Lourdes.',
    },
    {
      id: 'confirmacion',
      nombre: 'Confirmación',
      descripcion:
        'Fortalece el don del Espíritu Santo. Formación para adolescentes y jóvenes de la parroquia.',
      requisitos: [
        'Acta de bautismo y de Primera Comunión',
        'Inscripción al proceso de Confirmación',
        'Padrino o madrina confirmados',
        'Retiro y servicio pastoral',
      ],
      whatsappText:
        'Hola, deseo información sobre Confirmación en Nuestra Señora de Lourdes.',
    },
    {
      id: 'matrimonio',
      nombre: 'Matrimonios',
      descripcion:
        'Acompañamos a las parejas en la preparación al sacramento del Matrimonio.',
      requisitos: [
        'Actas de bautismo actualizadas de ambos',
        'Curso prematrimonial',
        'Entrevista con el párroco',
        'Trámites civiles al corriente',
      ],
      whatsappText:
        'Hola, deseo información para Matrimonio en la Parroquia Nuestra Señora de Lourdes.',
    },
    {
      id: 'uncion',
      nombre: 'Unción de los Enfermos',
      descripcion:
        'Consuelo y gracia para quienes enfrentan enfermedad grave o debilidad por la edad.',
      requisitos: [
        'Solicitar a la oficina o al sacerdote',
        'Puede celebrarse en templo, casa u hospital',
        'Familiar de contacto disponible',
      ],
      whatsappText:
        'Hola, necesito solicitar la Unción de los Enfermos en Nuestra Señora de Lourdes.',
    },
    {
      id: 'xv',
      nombre: 'XV Años / Presentaciones',
      descripcion:
        'Acción de gracias por la vida de las jóvenes y presentaciones de niños ante el Señor.',
      requisitos: [
        'Reservar fecha con anticipación',
        'Acta de bautismo cuando aplique',
        'Coordinación litúrgica con la parroquia',
        'Aportación según lineamientos vigentes',
      ],
      whatsappText:
        'Hola, deseo información para XV Años o Presentación en Nuestra Señora de Lourdes.',
    },
  ],

  // Grupos oficiales + encargados (listado parroquial, dic 2026).
  // #7 Marías: Maestra Nena (corrección explícita; no Sara Ostos).
  // #17 Sectores: Sara Ostos (indicación provisional de coordinación).
  pastorales: [
    { id: 'abba', nombre: 'Abbá', encargado: 'Lucrecia', icono: 'rosary' },
    { id: 'adoradores', nombre: 'Adoradores', encargado: 'Nora Vargas', icono: 'rosary' },
    {
      id: 'catequesis',
      nombre: 'Catequesis',
      encargado: 'Ernestina Gómez',
      icono: 'child',
    },
    {
      id: 'coro-infantil',
      nombre: 'Coro Infantil',
      encargado: 'Gabriela Mideles',
      icono: 'music',
    },
    {
      id: 'jovenes-profesionistas',
      nombre: 'Jóvenes Profesionistas',
      encargado: 'Valeria',
      icono: 'youth',
    },
    { id: 'liturgia', nombre: 'Liturgia', encargado: 'Alfredo Vargas', icono: 'music' },
    {
      id: 'marias-sagrarios',
      nombre: 'Marías de los Sagrarios',
      encargado: 'Maestra Nena',
      icono: 'rosary',
    },
    {
      id: 'matrimonios',
      nombre: 'Matrimonios',
      encargado: 'Jesús Eduardo Flores Villanueva y Rosa Leonor Peña Zamarripa',
      icono: 'family',
    },
    {
      id: 'monaguillos',
      nombre: 'Monaguillos',
      encargado: 'Diana y Adrián',
      icono: 'child',
    },
    {
      id: 'casa-comun',
      nombre: 'Pastoral Cuidado de la Casa Común',
      encargado: 'Amalia',
      icono: 'heart',
    },
    {
      id: 'pastoral-mujer',
      nombre: 'Pastoral de la Mujer',
      encargado: 'Roberta Leal',
      icono: 'heart',
    },
    {
      id: 'pastoral-salud',
      nombre: 'Pastoral de la Salud',
      encargado: 'Marco Chong',
      icono: 'heart',
    },
    {
      id: 'pastoral-social',
      nombre: 'Pastoral Social',
      encargado: 'Álvaro y Margarita Camacho',
      icono: 'heart',
    },
    {
      id: 'pastoral-vocacional',
      nombre: 'Pastoral Vocacional',
      encargado: 'Cecy Cavazos',
      icono: 'rosary',
    },
    {
      id: 'renovacion',
      nombre: 'Renovación',
      encargado: 'Carlos Gerardo Isidro Pérez y Odett Mejía Boer',
      icono: 'youth',
    },
    {
      id: 'san-charbel',
      nombre: 'San Chárbel',
      encargado: 'Claudia Manzur',
      icono: 'rosary',
    },
    { id: 'sectores', nombre: 'Sectores', encargado: 'Sara Ostos', icono: 'family' },
    { id: 'siervos', nombre: 'Siervos', encargado: 'Jorge Martínez', icono: 'heart' },
  ],

  galeria: [
    {
      id: 'foto-01',
      src: '/images/galeria/foto-01.jpg',
      alt: 'Celebración litúrgica en el templo parroquial',
      categoria: 'Liturgia',
    },
    {
      id: 'foto-02',
      src: '/images/galeria/foto-02.jpg',
      alt: 'Niños en representación guadalupana ante el altar',
      categoria: 'Comunidad',
    },
    {
      id: 'foto-03',
      src: '/images/galeria/foto-03.jpg',
      alt: 'Fachada y comunidad en fiesta parroquial',
      categoria: 'Templo',
    },
    {
      id: 'foto-04',
      src: '/images/galeria/foto-04.jpg',
      alt: 'Momento de bendición con la asamblea',
      categoria: 'Liturgia',
    },
    {
      id: 'foto-05',
      src: '/images/galeria/foto-05.jpeg',
      alt: 'Templo al atardecer con gruta de Lourdes',
      categoria: 'Virgen de Lourdes',
    },
    {
      id: 'foto-06',
      src: '/images/galeria/foto-06.jpg',
      alt: 'Bendición pastoral en el templo',
      categoria: 'Liturgia',
    },
    {
      id: 'foto-07',
      src: '/images/galeria/foto-07.jpg',
      alt: 'Grupo de niños y jóvenes en la parroquia',
      categoria: 'Comunidad',
    },
    {
      id: 'foto-08',
      src: '/images/galeria/foto-08.jpeg',
      alt: 'Vida comunitaria en Nuestra Señora de Lourdes',
      categoria: 'Comunidad',
    },
    // Placeholders 09–20 listos para mañana
    ...Array.from({ length: 12 }, (_, i) => {
      const n = String(i + 9).padStart(2, '0')
      const cats: GaleriaCategoria[] = [
        'Templo',
        'Liturgia',
        'Comunidad',
        'Virgen de Lourdes',
      ]
      return {
        id: `foto-${n}`,
        src: `/images/galeria/foto-${n}.jpg`,
        alt: `Galería parroquial — foto ${n}`,
        categoria: cats[i % cats.length],
      }
    }),
  ],

  contacto: {
    direccion: 'Ébano 401',
    colonia: 'Colonia Petrolera',
    cp: '89110',
    ciudad: 'Ciudad Madero / Tampico',
    estado: 'Tamaulipas',
    telefono: '+52 833 213 1903',
    telefonoWa: '5218332131903',
    email: 'parroquiadelourdestampico@yahoo.com',
    horarioNotaria: 'Lunes a viernes · 09:00–13:00 y 16:00–19:00 (sujeto a avisos)',
    facebook: 'https://www.facebook.com/share/1JSAP7zsJt/',
    facebookLabel: 'Parroquia de Nuestra Señora de Lourdes | Tampico',
    mapsUrl: 'https://maps.app.goo.gl/4ZnxMRTLjTcjiFh18',
    mapsEmbed:
      'https://www.google.com/maps?q=22.256471,-97.867046&z=17&output=embed',
    lat: 22.256471,
    lng: -97.867046,
  },

  nav: [
    { href: '#inicio', label: 'Inicio' },
    { href: '#horarios', label: 'Horarios' },
    { href: '#sacramentos', label: 'Sacramentos' },
    { href: '#comunidad', label: 'Comunidad' },
    { href: '#galeria', label: 'Galería' },
    { href: '#ubicacion', label: 'Ubicación' },
  ],
}

/** Horas de misa aplanadas para el widget “Próxima misa”. */
export const MISAS_SEMANA: { dia: number; hora: string; etiqueta: string }[] = [
  { dia: 0, hora: '08:00', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '09:00', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '10:00', etiqueta: 'Misa con niños' },
  { dia: 0, hora: '10:30', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '12:00', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '18:00', etiqueta: 'Misa juvenil' },
  { dia: 0, hora: '19:00', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '19:30', etiqueta: 'Misa dominical' },
  { dia: 1, hora: '09:00', etiqueta: 'Misa' },
  { dia: 1, hora: '18:00', etiqueta: 'Misa' },
  { dia: 1, hora: '20:00', etiqueta: 'Misa' },
  { dia: 2, hora: '09:00', etiqueta: 'Misa' },
  { dia: 2, hora: '18:00', etiqueta: 'Misa' },
  { dia: 2, hora: '19:00', etiqueta: 'Misa' },
  { dia: 2, hora: '20:00', etiqueta: 'Misa' },
  { dia: 3, hora: '09:00', etiqueta: 'Misa' },
  { dia: 3, hora: '18:00', etiqueta: 'Misa' },
  { dia: 3, hora: '19:00', etiqueta: 'Misa' },
  { dia: 3, hora: '20:00', etiqueta: 'Misa' },
  { dia: 4, hora: '08:00', etiqueta: 'Misa' },
  { dia: 4, hora: '09:00', etiqueta: 'Misa' },
  { dia: 4, hora: '19:00', etiqueta: 'Misa' },
  { dia: 5, hora: '09:00', etiqueta: 'Misa' },
  { dia: 5, hora: '18:00', etiqueta: 'Misa' },
  { dia: 5, hora: '19:00', etiqueta: 'Misa' },
  { dia: 6, hora: '09:00', etiqueta: 'Misa' },
  { dia: 6, hora: '18:00', etiqueta: 'Misa de precepto' },
  { dia: 6, hora: '19:00', etiqueta: 'Misa de precepto' },
]
