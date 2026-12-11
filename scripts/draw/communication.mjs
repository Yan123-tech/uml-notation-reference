import { Svg } from './lib.mjs'

export function drawCommunication() {
  const svg = new Svg(1320, 420)

  const obj = (x, y, name, w = 180, h = 56) => {
    svg.rect(x, y, w, h, { fill: '#FFFFFF' })
    svg.text(x + w / 2, y + h / 2, name, { size: 11, underline: true })
    return { x, y, w, h, right: x + w, bottom: y + h, cx: x + w / 2, cy: y + h / 2 }
  }

  obj(20, 100, 'студент : Студент', 150)
  obj(330, 100, 'ui : ЭкранЗаписи', 170)
  const service = obj(700, 100, 'booking : BookingService', 200)
  obj(1100, 100, 'repo : IntervalRepository', 200)
  obj(700, 300, 'notifier : NotificationSender', 200)

  // Сообщения рисуются на самих линиях связей; номера задают порядок.
  const horizontal = (x1, x2, y, label, labelAbove = true) => {
    svg.line(x1, y, x2, y, { end: 'filled' })
    svg.text((x1 + x2) / 2, y + (labelAbove ? -13 : 17), label, { size: 8.5, halo: true })
  }

  horizontal(175, 330, 140, '1: выбратьИнтервал()')
  horizontal(505, 700, 140, '2: создатьЗапись()')
  horizontal(905, 1100, 140, '2.1: найтиСвободный()')
  horizontal(700, 505, 158, '2.2 [занят]: отказ')

  svg.line(800, 156, 800, 300, { end: 'open' })
  svg.text(812, 232, '3: отправитьУведомление()', { size: 8.5, anchor: 'start' })

  return svg
}
