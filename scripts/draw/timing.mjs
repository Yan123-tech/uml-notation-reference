import { Svg } from './lib.mjs'

export function drawTiming() {
  const svg = new Svg(1320, 520)
  const x0 = 180
  const x1 = 440
  const x2 = 900
  const x3 = 1200

  const band = (y, segments) => {
    for (const s of segments) {
      svg.rect(s.from, y, s.to - s.from, 40, { fill: '#FFFFFF' })
      svg.text((s.from + s.to) / 2, y + 20, s.label, { size: 11 })
    }
  }

  svg.text(90, 140, 'Запись', { size: 12, weight: 500 })
  svg.text(90, 280, 'Интервал', { size: 12, weight: 500 })

  band(120, [
    { from: x0, to: x1, label: 'Создана' },
    { from: x1, to: x2, label: 'Подтверждена' },
    { from: x2, to: x3, label: 'Отменена' },
  ])
  band(260, [
    { from: x0, to: x1, label: 'Свободен' },
    { from: x1, to: x2, label: 'Забронирован' },
    { from: x2, to: x3, label: 'Свободен' },
  ])

  // Моменты событий
  for (const x of [x1, x2]) svg.line(x, 92, x, 420, { dash: '3,5', sw: 1, stroke: '#9CA3AF' })

  // Сообщения между линиями жизни
  svg.line(x1, 160, x1, 255, { end: 'filled' })
  svg.text(x1 + 12, 210, 'подтвердить()', { size: 11, anchor: 'start' })
  svg.line(x2, 160, x2, 255, { end: 'filled' })
  svg.text(x2 + 12, 210, 'отменить()', { size: 11, anchor: 'start' })
  svg.text(x2 + 12, 228, '{до начала ≥ 2 ч}', { size: 10, anchor: 'start', fill: '#4B5563' })

  // Ограничение длительности брони
  svg.line(450, 76, 890, 76, { end: 'open', start: 'open', sw: 1.5 })
  svg.text(670, 60, '{≤ 24 ч}', { size: 11, halo: true })
  svg.line(450, 76, 450, 120, { dash: '3,4', sw: 1 })
  svg.line(890, 76, 890, 120, { dash: '3,4', sw: 1 })

  // Ось времени
  svg.line(x0, 400, x3, 400, { sw: 1.5 })
  for (const [x, label] of [
    [x0, '0'],
    [x1, '10 мин'],
    [x2, '30 мин'],
    [x3, '40 мин'],
  ]) {
    svg.line(x, 400, x, 410, { sw: 1.5 })
    svg.text(x, 428, label, { size: 10 })
  }
  svg.text(x3 + 24, 400, 'время', { size: 10, anchor: 'start', fill: '#4B5563' })

  return svg
}
