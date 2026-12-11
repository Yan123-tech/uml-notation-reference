import { Svg } from './lib.mjs'

export function drawProfile() {
  const svg = new Svg(1040, 670)

  // Пакет профиля
  svg.rect(110, 80, 800, 440, { fill: '#FFFFFF' })
  svg.rect(110, 80, 250, 46, { fill: '#FFFFFF' })
  svg.text(235, 96, '«profile»', { size: 11, italic: true })
  svg.text(235, 114, 'Архитектура ИС', { size: 13, weight: 500 })

  // Стереотипы
  svg.rect(160, 190, 330, 140, { fill: '#FFFFFF' })
  svg.text(325, 212, '«stereotype»', { size: 11, italic: true })
  svg.text(325, 232, 'externalService', { weight: 500 })
  svg.line(160, 248, 490, 248)
  svg.text(172, 268, '+ provider: String', { size: 11, anchor: 'start' })
  svg.text(172, 288, '+ criticality: String', { size: 11, anchor: 'start' })

  svg.rect(160, 370, 330, 100, { fill: '#FFFFFF' })
  svg.text(325, 392, '«stereotype»', { size: 11, italic: true })
  svg.text(325, 412, 'audited', { weight: 500 })
  svg.line(160, 426, 490, 426)
  svg.text(172, 448, '+ level: String', { size: 11, anchor: 'start' })

  // Метаклассы
  svg.rect(700, 190, 180, 84, { fill: '#FFFFFF' })
  svg.text(790, 210, '«metaclass»', { size: 11, italic: true })
  svg.text(790, 232, 'Component', { weight: 500 })

  svg.rect(700, 350, 180, 84, { fill: '#FFFFFF' })
  svg.text(790, 370, '«metaclass»', { size: 11, italic: true })
  svg.text(790, 392, 'Class', { weight: 500 })

  // Расширения: стереотип → метакласс
  svg.line(490, 220, 700, 220, { end: 'filled' })
  svg.text(595, 204, '«extension»', { size: 11, halo: true })

  svg.ortho(
    [
      [490, 420],
      [620, 420],
      [620, 392],
      [700, 392],
    ],
    { end: 'filled' }
  )
  svg.text(500, 406, '«extension»', { size: 11, anchor: 'start' })

  // Применение стереотипа к элементу модели
  svg.rect(160, 570, 340, 84, { fill: '#FFFFFF' })
  svg.text(330, 590, '«externalService»', { size: 11, italic: true })
  svg.text(330, 610, 'Сервис единого входа', { size: 13, weight: 500 })
  svg.text(330, 632, '{provider = "ITMO ID"}', { size: 11, mono: true })

  return svg
}
