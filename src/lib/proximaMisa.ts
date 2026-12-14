import { MISAS_SEMANA } from '@/data/parroquiaData'

export type ProximaMisa = {
  etiqueta: string
  hora: string
  cuando: string
  fecha: Date
}

const DIAS = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
]

/** Calcula la próxima misa en zona America/Monterrey (aprox. local del navegador). */
export function calcularProximaMisa(ahora = new Date()): ProximaMisa {
  const candidatos: ProximaMisa[] = []

  for (let offset = 0; offset < 8; offset++) {
    const d = new Date(ahora)
    d.setDate(d.getDate() + offset)
    const dia = d.getDay()
    const delDia = MISAS_SEMANA.filter((m) => m.dia === dia)

    for (const m of delDia) {
      const [hh, mm] = m.hora.split(':').map(Number)
      const fecha = new Date(d)
      fecha.setHours(hh, mm, 0, 0)
      if (fecha.getTime() <= ahora.getTime()) continue

      let cuando: string
      if (offset === 0) cuando = `Hoy · ${m.hora}`
      else if (offset === 1) cuando = `Mañana · ${m.hora}`
      else cuando = `${DIAS[dia]} · ${m.hora}`

      candidatos.push({ etiqueta: m.etiqueta, hora: m.hora, cuando, fecha })
    }
  }

  candidatos.sort((a, b) => a.fecha.getTime() - b.fecha.getTime())
  return (
    candidatos[0] ?? {
      etiqueta: 'Misa dominical',
      hora: '08:00',
      cuando: 'Próximo domingo · 08:00',
      fecha: ahora,
    }
  )
}
