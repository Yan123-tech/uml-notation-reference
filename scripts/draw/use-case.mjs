import { Svg, actor, tw } from './lib.mjs'

export function drawUseCase() {
  const svg = new Svg(1340, 700)

  // Граница системы
  svg.rect(360, 40, 800, 600, { fill: '#FFFFFF' })
  svg.text(760, 62, 'Сервис записи на консультации', { weight: 500 })

  // Варианты использования
  const oval = (cx, cy, label, minRx = 92) => {
    const rx = Math.max(minRx, tw(label, 14.4) / 2 + 18)
    svg.ellipse(cx, cy, rx, 32, { fill: '#FFFFFF' })
    svg.text(cx, cy, label, { size: 12 })
    return { cx, cy, rx, left: cx - rx, right: cx + rx }
  }

  const book = oval(550, 140, 'Записаться на консультацию', 100)
  const cancel = oval(550, 240, 'Отменить запись')
  const view = oval(550, 340, 'Просмотреть свои записи', 100)
  const open = oval(550, 440, 'Открыть интервал')
  const close = oval(550, 540, 'Закрыть интервал')
  const check = oval(910, 140, 'Проверить доступность интервала', 115)
  const auth = oval(910, 240, 'Подтвердить личность', 100)
  const notify = oval(910, 540, 'Отправить уведомление', 100)

  // Акторы
  actor(svg, 150, 130, 'Студент')
  actor(svg, 150, 390, 'Преподаватель')
  actor(svg, 1215, 200, ['Сервис', 'единого входа'])

  // Ассоциации: роли слева, варианты использования внутри границы
  svg.line(174, 168, book.left, 145)
  svg.line(174, 168, cancel.left, 236)
  svg.line(174, 168, view.left, 344)
  svg.line(174, 428, open.left, 436)
  svg.line(174, 428, close.left, 544)

  // Внешняя система связана только с подтверждением личности
  svg.line(1185, 240, auth.right, 240)

  // include: базовый вариант → включаемый
  svg.line(book.right, 140, check.left, 140, { dash: '5,4', end: 'open' })
  svg.text((book.right + check.left) / 2, 126, '«include»', { size: 11, halo: true })
  svg.line(book.right - 20, 166, auth.left + 6, 226, { dash: '5,4', end: 'open' })
  svg.text(700, 222, '«include»', { size: 11, halo: true, anchor: 'start' })

  // extend: расширяющий вариант → базовый
  svg.ortho(
    [
      [notify.left, 540],
      [720, 540],
      [720, 240],
      [cancel.right, 240],
    ],
    { dash: '5,4', end: 'open' }
  )
  svg.text(732, 470, '«extend»', { size: 11, anchor: 'start' })

  return svg
}
