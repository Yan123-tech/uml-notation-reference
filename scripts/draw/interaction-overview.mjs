import { Svg, refFrame } from './lib.mjs'

export function drawInteractionOverview() {
  const svg = new Svg(1200, 780)

  // Рамка sd
  svg.rect(60, 40, 1080, 700, { fill: '#FFFFFF' })
  svg.path('M60,40 L112,40 L122,56 L60,56 Z', { fill: '#FFFFFF' })
  svg.text(68, 48, 'sd', { size: 11, italic: true, anchor: 'start' })
  svg.text(140, 48, 'Запись на консультацию', { size: 12, weight: 500, anchor: 'start' })

  // Начало
  svg.circle(150, 150, 8, { fill: '#111827' })
  svg.line(158, 150, 280, 150, { end: 'filled' })

  const ref1 = refFrame(svg, 280, 105, 360, 90, 'Проверить доступность интервала')
  const dec = { cx: 780, cy: 150, hw: 95, hh: 45 }
  svg.poly(`${dec.cx},${dec.cy - dec.hh} ${dec.cx + dec.hw},${dec.cy} ${dec.cx},${dec.cy + dec.hh} ${dec.cx - dec.hw},${dec.cy}`)
  svg.text(dec.cx, dec.cy, 'интервал свободен?', { size: 10, halo: true })
  svg.line(ref1.right, 150, dec.cx - dec.hw, 150, { end: 'filled' })

  // Ветвь «нет»
  const ref5 = refFrame(svg, 940, 105, 190, 90, 'Сообщить об отказе', { size: 10 })
  svg.line(dec.cx + dec.hw, 150, ref5.x, 150, { end: 'filled' })
  svg.text(872, 136, '[нет]', { size: 10, halo: true })
  svg.line(1035, 195, 1035, 246, { end: 'filled' })
  svg.circle(1035, 260, 11)
  svg.line(1027, 252, 1043, 268)
  svg.line(1043, 252, 1027, 268)

  // Ветвь «да»: создание записи
  svg.ortho(
    [
      [dec.cx, dec.cy + dec.hh],
      [dec.cx, 236],
      [445, 236],
      [445, 270],
    ],
    { end: 'filled' }
  )
  svg.text(dec.cx + 12, 222, '[да]', { size: 10, anchor: 'start' })
  const ref2 = refFrame(svg, 280, 270, 330, 90, 'Создать запись')

  // Параллельная часть
  svg.line(445, 360, 445, 410, { end: 'filled' })
  svg.rect(330, 410, 450, 8, { fill: '#111827', stroke: '#111827' })
  svg.line(365, 418, 365, 460, { end: 'filled' })
  svg.line(745, 418, 745, 460, { end: 'filled' })

  const ref3 = refFrame(svg, 200, 460, 290, 80, 'Уведомить студента', { size: 11 })
  const ref4 = refFrame(svg, 600, 460, 330, 80, 'Уведомить преподавателя', { size: 11 })

  svg.line(345, 540, 345, 610, { end: 'filled' })
  svg.line(765, 540, 765, 610, { end: 'filled' })
  svg.rect(330, 610, 450, 8, { fill: '#111827', stroke: '#111827' })
  svg.line(555, 618, 555, 676, { end: 'filled' })
  svg.circle(555, 692, 12)
  svg.circle(555, 692, 6, { fill: '#111827' })

  return svg
}
