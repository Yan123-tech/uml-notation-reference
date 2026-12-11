export type DiagramGroup = 'structural' | 'behavioral'

export interface NotationItem {
  /** Идентификатор фигуры в src/data/glyphs.ts */
  glyph: string
  title: string
  /** Одна строка смысла */
  meaning: string
  /** Одна строка: когда применять */
  when: string
}

export interface NotationSection {
  title?: string
  items: NotationItem[]
}

export interface NotationTable {
  title: string
  head: string[]
  rows: string[][]
}

export interface MappingRow {
  phrase: string
  element: string
}

export interface DiagramExample {
  label?: string
  task: string
  mappingTitle?: string
  mapping: MappingRow[]
  diagram: { src: string; alt: string; caption: string }
  decisions: string[]
}

export interface DiagramPage {
  slug: string
  title: string
  group: DiagramGroup
  /** Что моделирует — для сводной таблицы */
  tagline: string
  /** Когда выбирать — для сводной таблицы */
  when: string
  essence: string[]
  algorithm: string[]
  notationIntro?: string
  notation: NotationSection[]
  notationTable?: NotationTable
  examples: DiagramExample[]
  mistakes: string[]
  related?: { slug: string; label: string }[]
  /** Номера тем из lectures/pass-topics.md */
  examTopics?: string[]
}
