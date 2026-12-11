import { Svg } from './lib.mjs'

export function drawInternalStructure() {
  const svg = new Svg(1120, 660)

  // Инкапсулированный классификатор: рамка с именем
  svg.rect(180, 90, 780, 490, { fill: '#FFFFFF' })
  svg.rect(180, 90, 220, 40, { fill: '#FFFFFF' })
  svg.text(197, 110, 'BookingService', { size: 13, weight: 500, anchor: 'start' })

  // Части
  svg.box(270, 190, 280, 80, [{ text: 'handler : BookingHandler', size: 12 }])
  svg.box(270, 440, 280, 80, [{ text: 'repo : IntervalRepository', size: 12 }])
  svg.box(620, 440, 260, 80, [{ text: 'notifier : NotificationSender', size: 12 }])

  // Порты на границе
  svg.rect(173, 233, 14, 14, { fill: '#FFFFFF' })
  svg.rect(953, 473, 14, 14, { fill: '#FFFFFF' })
  svg.text(196, 214, 'booking', { size: 10, anchor: 'start', fill: '#4B5563' })
  svg.text(940, 456, 'notify', { size: 10, anchor: 'end', fill: '#4B5563' })

  // Делегирующие соединители
  svg.line(187, 240, 270, 240, { end: 'open' })
  svg.line(880, 480, 953, 480, { end: 'open' })

  // Сборочный соединитель: шар (repo) — гнездо (handler)
  const sx = 410
  svg.path(`M${sx - 9},270 A9,9 0 0 1 ${sx + 9},270`, { fill: '#FFFFFF' })
  svg.circle(sx, 440, 7, { fill: '#FFFFFF' })
  svg.line(sx, 270, sx, 433, { sw: 1.5 })

  // Предоставляемый интерфейс (шарик) на левом порту
  svg.line(173, 240, 132, 240)
  svg.circle(120, 240, 9, { fill: '#FFFFFF' })
  svg.text(120, 268, 'BookingAPI', { size: 11 })

  // Требуемый интерфейс (гнездо) на правом порту
  svg.line(967, 480, 1008, 480)
  svg.path('M1008,468 A12,12 0 0 1 1008,492', { fill: '#FFFFFF' })
  svg.text(1030, 512, 'Notification', { size: 9 })
svg.text(1030, 526, 'Gateway', { size: 9 })

  return svg
}
