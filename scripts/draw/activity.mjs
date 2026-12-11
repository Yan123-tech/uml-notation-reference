import { Svg, tw } from './lib.mjs'

export function drawActivity() {
  const svg = new Svg(1300, 880)
  const lanes = [
    { x: 60, w: 280, title: 'Студент' },
    { x: 340, w: 540, title: 'Система' },
    { x: 880, w: 360, title: 'Преподаватель' },
  ]

  // Рамка деятельности и дорожки
  svg.rect(60, 30, 1180, 830, { fill: '#FFFFFF' })
  svg.line(340, 30, 340, 860)
  svg.line(880, 30, 880, 860)
  svg.line(60, 76, 1240, 76)
  for (const l of lanes) svg.text(l.x + l.w / 2, 52, l.title, { weight: 500 })

  const action = (cx, top, label, w = 230) =>
    svg.box(cx - w / 2, top, w, 48, label, { rx: 12, size: 12 })

  // Начало
  svg.circle(200, 112, 9, { fill: '#111827' })
  svg.line(200, 121, 200, 150)

  action(200, 150, 'Выбрать интервал', 210)
  svg.line(200, 198, 200, 218)
  svg.ortho([[200, 218], [610, 218], [610, 230]], { end: 'filled' })

  // Проверка и решение
  action(610, 232, 'Проверить доступность', 240)
  svg.line(610, 280, 610, 302, { end: 'filled' })

  const dec = { cx: 610, cy: 352, hw: 110, hh: 50 }
  svg.poly(`${dec.cx},${dec.cy - dec.hh} ${dec.cx + dec.hw},${dec.cy} ${dec.cx},${dec.cy + dec.hh} ${dec.cx - dec.hw},${dec.cy}`)
  svg.text(dec.cx, dec.cy, 'интервал свободен?', { size: 11, halo: true })

  // [нет] — отказ, конечный узел потока
  svg.ortho([[dec.cx - dec.hw, dec.cy], [300, dec.cy]], { end: 'filled' })
  svg.text(415, 322, '[нет]', { size: 11, halo: true })
  action(200, 314, 'Сообщить об отказе', 200)
  svg.line(200, 362, 200, 418)
  svg.circle(200, 432, 12)
  svg.line(191, 423, 209, 441, { sw: 1.5 })
  svg.line(209, 423, 191, 441, { sw: 1.5 })

  // [да] — создание записи
  svg.line(dec.cx, dec.cy + dec.hh, dec.cx, 428)
  svg.text(dec.cx + 12, 404, '[да]', { size: 11, halo: true, anchor: 'start' })
  action(610, 430, 'Создать запись', 230)
  svg.line(610, 478, 610, 540)

  // Развилка: две параллельные ветви
  svg.rect(490, 536, 540, 8, { fill: '#111827', stroke: '#111827' })
  svg.line(520, 544, 520, 598, { end: 'filled' })
  svg.line(1000, 544, 1000, 598, { end: 'filled' })
  action(520, 600, 'Отправить уведомление', 240)
  action(1000, 600, 'Подтвердить запись', 240)
  svg.line(520, 648, 520, 726, { end: 'filled' })
  svg.line(1000, 648, 1000, 726, { end: 'filled' })

  // Соединение
  svg.rect(490, 726, 540, 8, { fill: '#111827', stroke: '#111827' })
  svg.line(610, 734, 610, 788, { end: 'filled' })

  // Конечный узел деятельности
  svg.circle(610, 802, 14)
  svg.circle(610, 802, 8, { fill: '#111827' })

  return svg
}
