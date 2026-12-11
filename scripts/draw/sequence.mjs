import { Svg, actor } from './lib.mjs'

export function drawSequence() {
  const svg = new Svg(1320, 800)

  // Участники
  actor(svg, 100, 40, null)
  svg.text(100, 116, 'Студент', { size: 12 })
  svg.line(100, 128, 100, 760, { dash: '6,4' })

  const heads = [
    { cx: 380, label: 'Экран записи' },
    { cx: 680, label: 'BookingService' },
    { cx: 940, label: 'IntervalRepository' },
    { cx: 1180, label: 'NotificationSender' },
  ]
  for (const h of heads) {
    svg.rect(h.cx - 80, 66, 160, 44, { fill: '#FFFFFF' })
    svg.text(h.cx, 88, h.label, { size: 12 })
    svg.line(h.cx, 110, h.cx, 760, { dash: '6,4' })
  }

  // Активации
  svg.rect(674, 210, 12, 450, { fill: '#FFFFFF' })
  svg.rect(934, 265, 12, 65, { fill: '#FFFFFF' })

  // Сообщения
  const msg = (x1, y1, x2, y2, label, kind = 'sync', labelDy = -12) => {
    const dashed = kind === 'reply' || kind === 'return'
    const end = kind === 'async' ? 'open' : 'filled'
    svg.line(x1, y1, x2, y2, { dash: dashed ? '5,4' : null, end: dashed ? 'open' : end })
    svg.text((x1 + x2) / 2, y1 + labelDy, label, { size: 11, halo: true })
  }

  msg(100, 160, 380, 160, 'выбратьИнтервал(id)')
  msg(380, 210, 674, 210, 'создатьЗапись(студент, интервал)')
  msg(680, 265, 934, 265, 'найтиСвободный(интервал)')
  msg(940, 330, 686, 330, 'Интервал', 'reply')

  // Комбинированный фрагмент alt
  svg.rect(300, 380, 1000, 280, { fill: 'none' })
  svg.path('M300,380 L342,380 L352,396 L300,396 Z', { fill: '#FFFFFF' })
  svg.text(308, 388, 'alt', { size: 11, italic: true, anchor: 'start' })
  svg.text(312, 410, '[интервал свободен]', { size: 11, anchor: 'start' })
  svg.line(300, 580, 1300, 580, { dash: '4,4', sw: 1 })
  svg.text(312, 594, '[интервал занят]', { size: 11, anchor: 'start' })

  // Самовызов
  svg.path('M686,430 L740,430 L740,468 L686,468', { end: 'filled' })
  svg.text(750, 444, 'создатьЗапись()', { size: 11, anchor: 'start' })

  msg(680, 510, 380, 510, 'Запись', 'reply')
  // Асинхронный сигнал: открытая стрелка, отправитель не ждёт
  svg.line(680, 550, 1180, 550, { end: 'open' })
  svg.text(930, 538, 'отправитьПодтверждение(запись)', { size: 11, halo: true })

  msg(680, 620, 380, 620, 'отказ «интервал занят»', 'reply')
  msg(380, 700, 100, 700, 'результат', 'reply')

  return svg
}
