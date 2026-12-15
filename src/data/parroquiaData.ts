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
  /** Atención al público en oficina parroquial (tarjeta oficial). */
  oficina: HorarioBloque[]
  confesiones: HorarioBloque
  horaSanta: HorarioBloque
}

export interface SacramentoSeccion {
  titulo: string
  items: string[]
}

export interface SacramentoNota {
  texto: string
  /** Resalta plazos o montos importantes. */
  destacada?: boolean
}

export interface Sacramento {
  id: string
  nombre: string
  descripcion: string
  /** Lista corta / “Para separar” (también alimenta el modal). */
  requisitos: string[]
  /** Bloques adicionales (horarios, modalidades, donativos). */
  secciones?: SacramentoSeccion[]
  notas?: SacramentoNota[]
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
  /** Resumen de atención en oficina (tarjeta oficial). */
  horarioOficina: string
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

  // Horarios de eucaristía y oficina (tarjeta oficial + audio dic 2026).
  horarios: {
    misas: [
      {
        titulo: 'Martes a sábado',
        dias: 'Martes a sábado',
        horas: ['09:00', '19:00'],
        nota: 'Eucaristías fijas: mañana y noche. El sábado por la tarde cumple precepto dominical.',
      },
      {
        titulo: 'Domingo',
        dias: 'Domingo',
        horas: ['09:00', '10:30', '12:00', '18:00'],
        nota: 'Cuatro eucaristías. La de 10:30 es para niños.',
      },
    ],
    oficina: [
      {
        titulo: 'Oficina',
        dias: 'Martes a sábado',
        horas: ['09:30 – 18:30'],
        nota: 'Horario de atención al público.',
      },
      {
        titulo: 'Oficina · domingo',
        dias: 'Domingo',
        horas: ['09:30 – 12:30'],
      },
      {
        titulo: 'Trámites',
        dias: 'Martes a sábado',
        horas: ['09:30 – 18:00'],
        nota: 'Documentos, separaciones y consultas administrativas.',
      },
    ],
    confesiones: {
      titulo: 'Confesiones',
      dias: 'Viernes y antes de las misas de precepto',
      horas: ['10:00', '12:00', 'Antes de misa (solicitar al sacerdote)'],
      nota: 'También se atiende con cita en la oficina parroquial.',
    },
    horaSanta: {
      titulo: 'Hora Santa / Exposición del Santísimo',
      dias: 'Según calendario litúrgico (avisos en templo y Facebook)',
      horas: ['Consultar cartelera semanal'],
      nota: 'Especialmente en Adviento, Cuaresma y primeras semanas del mes.',
    },
  },

  // Requisitos oficiales (oficina parroquial, dic 2026) — texto limpio, no fotos.
  sacramentos: [
    {
      id: 'bautizo',
      nombre: 'Bautizos',
      descripcion:
        'El primer sacramento de la vida cristiana. Separa tu fecha en la oficina con la solicitud y documentos.',
      requisitos: [
        'Llenar solicitud',
        'Copia del acta de nacimiento del bebé',
        'Nombres completos de padrinos',
        'Anticipo de $1,000.00',
        'Copia del acta de matrimonio de la Iglesia Católica de los padrinos',
        'Copia del acta de confirmación de los padrinos (si son solteros)',
        'Comprobantes de pláticas prebautismales de papás y padrinos',
      ],
      secciones: [
        {
          titulo: 'En la capilla (donativo $1,500.00)',
          items: [
            'Cupo máximo: 45 personas',
            'Martes a sábado: 10:00, 11:00, 12:00, 13:00 y 16:00',
            'Domingo: 13:15 en el templo',
          ],
        },
        {
          titulo: 'Bautizos comunitarios',
          items: [
            '4.º domingo de cada mes',
            'Donativo: $550.00',
          ],
        },
      ],
      notas: [
        {
          texto:
            'Entregar comprobantes de pláticas y liquidar $500.00 a más tardar 20 días antes del bautismo.',
          destacada: true,
        },
        {
          texto:
            'Pláticas en la Parroquia de Lourdes: 1.er y 3.er sábado de cada mes, de 17:00 a 19:00.',
        },
      ],
      whatsappText:
        'Hola, deseo información para Bautizo en la Parroquia Nuestra Señora de Lourdes.',
    },
    {
      id: 'comunion',
      nombre: 'Primera Comunión',
      descripcion:
        'Preparación catequética para recibir por primera vez el Cuerpo de Cristo. Separa con la solicitud en la oficina.',
      requisitos: [
        'Llenar solicitud',
        'Copia del acta de bautismo',
        'Comprobante de preparación de 1.ª Comunión',
        'Nombre completo de padrinos',
        'Copia del acta de matrimonio religioso',
        'Copia del acta de confirmación (si el padrino o madrina es soltero/a)',
        'Anticipo del 60% del donativo total',
      ],
      notas: [
        {
          texto: 'Liquidar el donativo 20 días antes de la ceremonia.',
          destacada: true,
        },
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
        'Consultar requisitos vigentes en la oficina parroquial',
        'Inscripción al proceso de Confirmación',
        'Padrino o madrina según lineamientos diocesanos',
      ],
      whatsappText:
        'Hola, deseo información sobre Confirmación en Nuestra Señora de Lourdes.',
    },
    {
      id: 'matrimonio',
      nombre: 'Matrimonios',
      descripcion:
        'Los requisitos dependen de cada caso. Es necesario acudir o llamar a la parroquia para orientación personalizada.',
      requisitos: [
        'Acudir o llamar a la parroquia (obligatorio; varía según el caso)',
        'Entrevista y orientación en la oficina',
        'No iniciar trámites solo con información de la web',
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
        'Acción de gracias por la vida de las jóvenes y presentaciones de niños ante el Señor. Coordinar en parroquia.',
      requisitos: [
        'Acudir o llamar a la oficina para requisitos y fechas',
        'Reservar con anticipación',
        'Coordinación litúrgica con la parroquia',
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
    horarioOficina:
      'Martes a sábado 09:30–18:30 · Domingo 09:30–12:30 · Trámites hasta 18:00',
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

/** Horas de misa aplanadas para el widget “Próxima misa” (oficina parroquial, dic 2026). */
export const MISAS_SEMANA: { dia: number; hora: string; etiqueta: string }[] = [
  { dia: 0, hora: '09:00', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '10:30', etiqueta: 'Misa con niños' },
  { dia: 0, hora: '12:00', etiqueta: 'Misa dominical' },
  { dia: 0, hora: '18:00', etiqueta: 'Misa dominical' },
  // Sin eucaristía fija el lunes (según oficina).
  { dia: 2, hora: '09:00', etiqueta: 'Misa' },
  { dia: 2, hora: '19:00', etiqueta: 'Misa' },
  { dia: 3, hora: '09:00', etiqueta: 'Misa' },
  { dia: 3, hora: '19:00', etiqueta: 'Misa' },
  { dia: 4, hora: '09:00', etiqueta: 'Misa' },
  { dia: 4, hora: '19:00', etiqueta: 'Misa' },
  { dia: 5, hora: '09:00', etiqueta: 'Misa' },
  { dia: 5, hora: '19:00', etiqueta: 'Misa' },
  { dia: 6, hora: '09:00', etiqueta: 'Misa' },
  { dia: 6, hora: '19:00', etiqueta: 'Misa de precepto' },
]
