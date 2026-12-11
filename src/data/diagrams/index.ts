import type { DiagramPage, DiagramGroup } from '../types'
import { classDiagram } from './class-diagram'
import { objectDiagram } from './object'
import { packageDiagram } from './package'
import { componentDiagram } from './component'
import { internalStructure } from './internal-structure'
import { deployment } from './deployment'
import { profile } from './profile'
import { useCase } from './use-case'
import { activity } from './activity'
import { stateMachine } from './state-machine'
import { sequence } from './sequence'
import { communication } from './communication'
import { interactionOverview } from './interaction-overview'
import { timing } from './timing'

export const pages: DiagramPage[] = [
  classDiagram,
  objectDiagram,
  packageDiagram,
  componentDiagram,
  internalStructure,
  deployment,
  profile,
  useCase,
  activity,
  stateMachine,
  sequence,
  communication,
  interactionOverview,
  timing,
]

export const groupTitles: Record<DiagramGroup, string> = {
  structural: 'Структурные',
  behavioral: 'Поведенческие',
}

export const groups = (['structural', 'behavioral'] as const).map((id) => ({
  id,
  title: groupTitles[id],
  pages: pages.filter((p) => p.group === id),
}))

export function findPage(slug: string): DiagramPage | undefined {
  return pages.find((p) => p.slug === slug)
}

export function neighbours(slug: string) {
  const i = pages.findIndex((p) => p.slug === slug)
  return {
    prev: i > 0 ? pages[i - 1] : null,
    next: i >= 0 && i < pages.length - 1 ? pages[i + 1] : null,
  }
}
