import { MISAS_SEMANA } from '@/data/parroquiaData'

export type ProximaMisa = {
  etiqueta: string
  hora: string
  cuando: string
  fecha: Date
  esHoy: boolean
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

/** Reloj de Ciudad Madero / Tampico. */
export function ahoraEnTampico(base = new Date()): Date {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Monterrey',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(base)

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0)

  return new Date(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour') === 24 ? 0 : get('hour'),
    get('minute'),
    get('second')
  )
}

/** Calcula la próxima misa con hora de Tampico/Ciudad Madero. */
export function calcularProximaMisa(base = new Date()): ProximaMisa {
  const ahora = ahoraEnTampico(base)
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

      const esHoy = offset === 0
      let cuando: string
      if (esHoy) cuando = `Hoy · ${m.hora}`
      else if (offset === 1) cuando = `Mañana · ${m.hora}`
      else cuando = `${DIAS[dia]} · ${m.hora}`

      candidatos.push({
        etiqueta: m.etiqueta,
        hora: m.hora,
        cuando,
        fecha,
        esHoy,
      })
    }
  }

  candidatos.sort((a, b) => a.fecha.getTime() - b.fecha.getTime())
  return (
    candidatos[0] ?? {
      etiqueta: 'Misa dominical',
      hora: '09:00',
      cuando: 'Próximo domingo · 09:00',
      fecha: ahora,
      esHoy: false,
    }
  )
}
