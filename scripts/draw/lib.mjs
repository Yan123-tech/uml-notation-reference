/**
 * Минимальная библиотека для ручной отрисовки UML-фигур в SVG.
 * Каждая фигура — статический файл public/diagrams/*.svg без внешних ссылок.
 * Координатная сетка кратна 10 px, толщины и цвета совпадают с PlantUML-выводом.
 */
export const INK = '#111827'
export const PAPER = '#FFFFFF'
export const MUTED = '#4B5563'
export const FONT = "Inter, -apple-system, 'Segoe UI', system-ui, sans-serif"
export const FONT_SCALE = 1.2

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const NARROW = new Set(['i', 'l', 'j', 'I', '.', ',', ':', ';', '!', '|', '(', ')', '[', ']', "'", ' '])

/** Приблизительная ширина строки: нужна только для раскладки рамок. */
export function tw(str, size = 13) {
  let units = 0
  for (const ch of String(str)) {
    if (NARROW.has(ch)) units += 0.3
    else if (ch === '«' || ch === '»' || ch === '"') units += 0.38
    else if (ch >= 'А' && ch <= 'Я') units += 0.62
    else if (ch >= 'а' && ch <= 'я') units += 0.56
    else if (ch >= 'A' && ch <= 'Z') units += 0.64
    else units += 0.52
  }
  return units * size
}

const MARKERS = `
  <marker id="open" viewBox="0 0 16 16" markerWidth="16" markerHeight="16" refX="15" refY="8" orient="auto" markerUnits="userSpaceOnUse">
    <path d="M1,2 L15,8 L1,14" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
  <marker id="filled" viewBox="0 0 16 16" markerWidth="16" markerHeight="16" refX="15" refY="8" orient="auto" markerUnits="userSpaceOnUse">
    <path d="M1,2 L15,8 L1,14 Z" fill="${INK}" stroke="${INK}" stroke-width="1"/>
  </marker>
  <marker id="inherit" viewBox="0 0 16 16" markerWidth="16" markerHeight="16" refX="15" refY="8" orient="auto" markerUnits="userSpaceOnUse">
    <path d="M1,2 L15,8 L1,14 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="miter"/>
  </marker>
  <marker id="comp" viewBox="0 0 18 12" markerWidth="18" markerHeight="12" refX="1" refY="6" orient="auto" markerUnits="userSpaceOnUse">
    <path d="M1,6 L7,1 L13,6 L7,11 Z" fill="${INK}" stroke="${INK}" stroke-width="1"/>
  </marker>
  <marker id="aggr" viewBox="0 0 18 12" markerWidth="18" markerHeight="12" refX="1" refY="6" orient="auto" markerUnits="userSpaceOnUse">
    <path d="M1,6 L7,1 L13,6 L7,11 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
  </marker>
  <marker id="circle" viewBox="0 0 12 12" markerWidth="12" markerHeight="12" refX="6" refY="6" orient="auto" markerUnits="userSpaceOnUse">
    <circle cx="6" cy="6" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
  </marker>`

export class Svg {
  constructor(width, height) {
    this.width = Math.round(width)
    this.height = Math.round(height)
    this.body = []
    this.openGroup = null
  }

  raw(s) {
    this.body.push(s)
    return this
  }

  rect(x, y, w, h, o = {}) {
    const { rx = 0, fill = PAPER, stroke = INK, sw = 1.5, dash = null, opacity = 1 } = o
    const d = dash ? ` stroke-dasharray="${dash}"` : ''
    this.body.push(
      `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${d}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`
    )
    return { x, y, w, h, right: x + w, bottom: y + h, cx: x + w / 2, cy: y + h / 2 }
  }

  line(x1, y1, x2, y2, o = {}) {
    const { stroke = INK, sw = 1.5, dash = null, start = null, end = null } = o
    const d = dash ? ` stroke-dasharray="${dash}"` : ''
    const s = start ? ` marker-start="url(#${start})"` : ''
    const e = end ? ` marker-end="url(#${end})"` : ''
    this.body.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d}${s}${e}/>`
    )
    return this
  }

  path(d, o = {}) {
    const { fill = 'none', stroke = INK, sw = 1.5, dash = null, start = null, end = null, linejoin = 'miter' } = o
    const da = dash ? ` stroke-dasharray="${dash}"` : ''
    const s = start ? ` marker-start="url(#${start})"` : ''
    const e = end ? ` marker-end="url(#${end})"` : ''
    this.body.push(
      `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="${linejoin}"${da}${s}${e}/>`
    )
    return this
  }

  poly(points, o = {}) {
    const { fill = PAPER, stroke = INK, sw = 1.5, dash = null } = o
    const da = dash ? ` stroke-dasharray="${dash}"` : ''
    this.body.push(
      `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"${da}/>`
    )
    return this
  }

  ellipse(cx, cy, rx, ry, o = {}) {
    const { fill = PAPER, stroke = INK, sw = 1.5, dash = null } = o
    const da = dash ? ` stroke-dasharray="${dash}"` : ''
    this.body.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${da}/>`
    )
    return this
  }

  circle(cx, cy, r, o = {}) {
    const { fill = PAPER, stroke = INK, sw = 1.5, dash = null } = o
    const da = dash ? ` stroke-dasharray="${dash}"` : ''
    this.body.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${da}/>`)
    return this
  }

  text(x, y, str, o = {}) {
    let {
      size = 13,
      anchor = 'middle',
      weight = 400,
      italic = false,
      mono = false,
      fill = INK,
      halo = false,
      spacing = 0,
      underline = false,
    } = o
    size = size * FONT_SCALE
    const base = y + size * 0.36
    const style = `${italic ? ' font-style="italic"' : ''}${weight !== 400 ? ` font-weight="${weight}"` : ''}`
    const haloAttrs = halo
      ? ` stroke="${PAPER}" stroke-width="5" paint-order="stroke" stroke-linejoin="round"`
      : ''
    this.body.push(
      `<text x="${x}" y="${base}" font-family="${mono ? 'JetBrains Mono, ui-monospace, monospace' : FONT}" font-size="${size}" text-anchor="${anchor}" fill="${fill}"${style}${haloAttrs}${
        spacing ? ` letter-spacing="${spacing}"` : ''
      }${underline ? ' text-decoration="underline"' : ''}>${esc(str)}</text>`
    )
    return this
  }

  /** Прямоугольник с многострочным центрированным текстом. Строки могут быть объектами. */
  box(x, y, w, h, lines, o = {}) {
    const { rx = 0, fill = PAPER, stroke = INK, sw = 1.5, dash = null } = o
    this.rect(x, y, w, h, { rx, fill, stroke, sw, dash })
    const arr = Array.isArray(lines) ? lines : [{ text: lines }]
    const lh = o.lineHeight ?? 18
    const total = arr.length * lh
    let cy = y + h / 2 - total / 2 + lh / 2
    for (const l of arr) {
      const line = typeof l === 'string' ? { text: l } : l
      this.text(line.x ?? x + w / 2, cy, line.text, {
        size: line.size ?? o.size ?? 13,
        anchor: line.anchor ?? 'middle',
        weight: line.weight ?? 400,
        italic: line.italic ?? false,
        mono: line.mono ?? false,
        fill: line.fill ?? INK,
        halo: false,
      })
      cy += lh
    }
    return { x, y, w, h, right: x + w, bottom: y + h, cx: x + w / 2, cy: y + h / 2 }
  }

  /** Ортогональная ломаная со скруглёнными углами. */
  ortho(points, o = {}) {
    const { r = 8 } = o
    let d = `M${points[0][0]},${points[0][1]}`
    for (let i = 1; i < points.length - 1; i++) {
      const [px, py] = points[i - 1]
      const [cx, cy] = points[i]
      const [nx, ny] = points[i + 1]
      const inLen = Math.hypot(cx - px, cy - py)
      const outLen = Math.hypot(nx - cx, ny - cy)
      const rr = Math.min(r, inLen / 2, outLen / 2)
      const ux1 = (cx - px) / (inLen || 1)
      const uy1 = (cy - py) / (inLen || 1)
      const ux2 = (nx - cx) / (outLen || 1)
      const uy2 = (ny - cy) / (outLen || 1)
      const ax = cx - ux1 * rr
      const ay = cy - uy1 * rr
      const bx = cx + ux2 * rr
      const by = cy + uy2 * rr
      d += ` L${ax},${ay} Q${cx},${cy} ${bx},${by}`
    }
    const last = points[points.length - 1]
    d += ` L${last[0]},${last[1]}`
    return this.path(d, o)
  }

  /** Линия со стрелкой и подписью по центру (с белой подложкой). */
  arrow(x1, y1, x2, y2, o = {}) {
    const { dash = null, start = null, end = 'open', label = null, sw = 1.5 } = o
    this.line(x1, y1, x2, y2, { dash, start, end, sw })
    if (label) {
      const mx = (x1 + x2) / 2
      const my = (y1 + y2) / 2
      const off = o.labelOffset ?? { dx: 0, dy: -9 }
      this.text(mx + off.dx, my + off.dy, label, { size: o.labelSize ?? 12, halo: true })
    }
    return this
  }

  /** Треугольник-стрелка, нарисованный вручную (для стрелок под углом, где маркер не нужен). */
  toSvg() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.width}" height="${this.height}" viewBox="0 0 ${this.width} ${this.height}" font-family="${FONT}" role="img">
<defs>${MARKERS}
</defs>
<rect x="0" y="0" width="${this.width}" height="${this.height}" fill="${PAPER}"/>
${this.body.join('\n')}
</svg>
`
  }
}

/** Актёр: голова, корпус, руки, ноги; подпись под фигурой. */
export function actor(svg, cx, top, label, o = {}) {
  const { size = 13, labelDy = 74 } = o
  svg.circle(cx, top + 9, 9, { sw: 1.5 })
  svg.line(cx, top + 18, cx, top + 44)
  svg.line(cx - 17, top + 28, cx + 17, top + 28)
  svg.line(cx, top + 44, cx - 14, top + 66)
  svg.line(cx, top + 44, cx + 14, top + 66)
  const labels = Array.isArray(label) ? label : label ? [label] : []
  labels.forEach((l, i) => svg.text(cx, top + labelDy - 6 + i * 16, l, { size }))
  return { cx, top, bottom: top + 66, labelY: top + labelDy }
}

/** Папка пакета: прямоугольник с язычком. */
export function pkgIcon(svg, x, y, w, h, name, o = {}) {
  const tab = o.tab ?? 28
  svg.path(`M${x},${y + 6} L${x},${y} L${x + tab},${y} L${x + tab + 8},${y + 10} L${x + w},${y + 10} L${x + w},${y + h} L${x},${y + h} Z`, {
    fill: PAPER,
    stroke: INK,
    sw: 1.5,
  })
  svg.text(x + w / 2, y + 10 + (h - 10) / 2, name, { size: o.size ?? 13, weight: o.weight ?? 500 })
  return { x, y, w, h, right: x + w, bottom: y + h }
}

/** Рамка варианта использования с ключевым словом `ref`. */
export function refFrame(svg, x, y, w, h, title, o = {}) {
  svg.rect(x, y, w, h, { fill: PAPER })
  svg.path(`M${x},${y} L${x + 42},${y} L${x + 52},${y + 16} L${x},${y + 16} Z`, { fill: PAPER, stroke: INK, sw: 1.5 })
  svg.text(x + 7, y + 8, o.op ?? 'ref', { size: 11, anchor: 'start', italic: true })
  svg.text(x + w / 2, y + h / 2, title, { size: o.size ?? 13 })
  return { x, y, w, h, right: x + w, bottom: y + h }
}
