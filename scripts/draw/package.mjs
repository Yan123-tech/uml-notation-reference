import { Svg, pkgIcon } from './lib.mjs'

export function drawPackage() {
  const svg = new Svg(1040, 540)

  const web = pkgIcon(svg, 90, 120, 210, 90, 'Веб-интерфейс')
  const app = pkgIcon(svg, 380, 120, 220, 90, 'Приложение')
  const dom = pkgIcon(svg, 700, 120, 240, 90, 'Предметная область')
  const infra = pkgIcon(svg, 380, 360, 220, 90, 'Инфраструктура')

  // Зависимости: от зависящего пакета к независимому
  svg.arrow(web.right, 165, app.x, 165, { dash: '5,4', end: 'open', sw: 1.5 })
  svg.text((web.right + app.x) / 2, 148, '«use»', { size: 11, halo: true })

  svg.arrow(app.right, 165, dom.x, 165, { dash: '5,4', end: 'open', sw: 1.5 })
  svg.text((app.right + dom.x) / 2, 148, '«use»', { size: 11, halo: true })

  svg.line(490, 210, 490, 360, { dash: '5,4', end: 'open' })
  svg.text(502, 288, '«import»', { size: 11, anchor: 'start' })

  svg.ortho(
    [
      [infra.right, 405],
      [820, 405],
      [820, 210],
    ],
    { dash: '5,4', end: 'open' }
  )
  svg.text(800, 392, '«use»', { size: 11, anchor: 'end', halo: true })

  return svg
}
