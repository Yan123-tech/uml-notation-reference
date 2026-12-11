#!/usr/bin/env node
/**
 * Сборка статических SVG для страниц справочника.
 *
 * 1. Раскладные диаграммы (классы, компоненты, развёртывание) генерируются
 *    из PlantUML: src/diagrams/*.puml → public/diagrams/*.svg.
 * 2. Диаграммы, которых в PlantUML нет либо которые он передаёт неточно
 *    (активность с дорожками, состояния, объекты, пакеты, профиль,
 *    последовательность, коммуникация, обзор взаимодействия, синхронизация,
 *    внутренняя структура, использования), рисуются кодом в scripts/draw/*.mjs.
 *
 * Запуск: npm run diagrams
 * Для PlantUML нужен Java и plantuml.jar: положите его в tools/plantuml.jar
 * или задайте PLANTUML_JAR. Готовые SVG лежат в репозитории, поэтому сборка
 * сайта (npm run build) от Java не зависит.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { figures } from './draw/index.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pumlDir = join(root, 'src/diagrams')
const outDir = join(root, 'public/diagrams')

mkdirSync(outDir, { recursive: true })

const FONT_STACK = "Inter, -apple-system, 'Segoe UI', system-ui, sans-serif"

/** Приводит вывод PlantUML к общей палитре справочника. */
function normalize(svg) {
  return (
    svg
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/stroke:#000000/g, 'stroke:#111827')
      .replace(/stroke="#000000"/g, 'stroke="#111827"')
      .replace(/fill="#000000"/g, 'fill="#111827"')
      .replace(/fill="#F1F1F1"/gi, 'fill="#FFFFFF"')
      .replace(/fill="#F5F5F5"/gi, 'fill="#FFFFFF"')
      .replace(/stroke-width:1\.0/g, 'stroke-width:1.5')
      .replace(/stroke-width="1\.0"/g, 'stroke-width="1.5"')
      .replace(/font-family="Inter"/g, `font-family="${FONT_STACK}"`)
      .replace(/font-family="sans-serif"/g, `font-family="${FONT_STACK}"`)
      // PlantUML ставит фиксированную высоту в style; оставляем только ширину,
      // чтобы SVG корректно масштабировался внутри контейнера.
      .replace(/\s{2,}/g, ' ')
  )
}

function findPlantUml() {
  const candidates = [process.env.PLANTUML_JAR, join(root, 'tools/plantuml.jar')].filter(Boolean)
  for (const c of candidates) if (existsSync(c)) return c
  try {
    execFileSync('plantuml', ['-version'], { stdio: 'ignore' })
    return 'plantuml'
  } catch {
    return null
  }
}

function buildWithPlantUml() {
  const sources = readdirSync(pumlDir).filter((f) => f.endsWith('.puml') && !f.startsWith('_'))
  const jar = findPlantUml()
  if (!jar) {
    const missing = sources.filter((f) => !existsSync(join(outDir, f.replace('.puml', '.svg'))))
    console.warn(
      `PlantUML не найден: диаграммы из scripts/uml не пересобраны.` +
        (missing.length ? ` Отсутствуют: ${missing.join(', ')}` : ' Готовые SVG на месте.')
    )
    return
  }
  const args = ['-tsvg', '-charset', 'UTF-8', '-o', outDir]
  if (jar === 'plantuml') execFileSync('plantuml', [...args, ...sources.map((f) => join(pumlDir, f))], { stdio: 'inherit' })
  else execFileSync('java', ['-jar', jar, ...args, ...sources.map((f) => join(pumlDir, f))], { stdio: 'inherit' })

  for (const f of sources) {
    const file = join(outDir, f.replace('.puml', '.svg'))
    const svg = readFileSync(file, 'utf8')
    writeFileSync(file, normalize(svg))
  }
  console.log(`PlantUML: ${sources.length} файлов`)
}

function buildDrawn() {
  for (const f of figures) {
    const svg = f.draw().toSvg()
    if (/<script|xlink:href="http/.test(svg)) throw new Error(`Внешние ссылки в ${f.file}`)
    writeFileSync(join(outDir, `${f.file}.svg`), svg)
  }
  console.log(`Вручную отрисовано: ${figures.length} файлов`)
}

buildWithPlantUml()
buildDrawn()

const total = readdirSync(outDir).filter((f) => f.endsWith('.svg')).length
console.log(`Готово: ${total} SVG в public/diagrams`)
