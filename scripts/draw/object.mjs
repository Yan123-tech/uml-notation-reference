import { Svg, tw } from './lib.mjs'

export function drawObject() {
  const svg = new Svg(1060, 580)

  const obj = (x, y, name, slots, w = 230) => {
    svg.rect(x, y, w, 34, { fill: '#FFFFFF' })
    svg.text(x + w / 2, y + 17, name, { size: 12, weight: 500, underline: true })
    svg.line(x, y + 34, x + w, y + 34)
    slots.forEach((s, i) => svg.text(x + 12, y + 52 + i * 20, s, { size: 11, anchor: 'start' }))
    svg.rect(x, y, w, 34 + slots.length * 20 + 12, { fill: 'none' })
    return { x, y, w, h: 34 + slots.length * 20 + 12, right: x + w, bottom: y + 34 + slots.length * 20 + 12, cx: x + w / 2 }
  }

  const schedule = obj(40, 120, 'расписание : Расписание', ['период = 14–18 сентября'], 276)
  const slot = obj(410, 120, 'интервал : Интервал', ['начало = 2026-09-14 10:00', 'конец = 2026-09-14 10:30'], 250)
  const booking = obj(760, 120, 'запись : Запись', ['статус = подтверждена', 'создана = 2026-09-13 18:20'], 240)
  const student = obj(410, 400, 'студент : Студент', ['ФИО = Иванов И. И.', 'группа = M3311'], 250)

  // Связи (экземпляры ассоциаций)
  svg.line(schedule.right, 168, slot.x, 168)
  svg.text((schedule.right + slot.x) / 2, 150, 'содержит', { size: 11, halo: true })
  svg.line(slot.right, 168, booking.x, 168)
  svg.text((slot.right + booking.x) / 2, 150, 'активная', { size: 11, halo: true })

  svg.ortho([[student.cx, 400], [student.cx, 300], [880, 300], [880, 196]], { end: null })
  svg.text(700, 286, 'создал', { size: 11, halo: true })

  return svg
}
