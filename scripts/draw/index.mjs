import { drawUseCase } from './use-case.mjs'
import { drawActivity } from './activity.mjs'
import { drawState } from './state.mjs'
import { drawObject } from './object.mjs'
import { drawPackage } from './package.mjs'
import { drawProfile } from './profile.mjs'
import { drawInternalStructure } from './internal-structure.mjs'
import { drawSequence } from './sequence.mjs'
import { drawCommunication } from './communication.mjs'
import { drawInteractionOverview } from './interaction-overview.mjs'
import { drawTiming } from './timing.mjs'

export const figures = [
  { file: 'use-case', title: 'Диаграмма использования', draw: drawUseCase },
  { file: 'activity', title: 'Диаграмма деятельности', draw: drawActivity },
  { file: 'state-machine', title: 'Диаграмма состояний', draw: drawState },
  { file: 'object', title: 'Диаграмма объектов', draw: drawObject },
  { file: 'package', title: 'Диаграмма пакетов', draw: drawPackage },
  { file: 'profile', title: 'Диаграмма профиля', draw: drawProfile },
  { file: 'internal-structure', title: 'Диаграмма внутренней структуры', draw: drawInternalStructure },
  { file: 'sequence', title: 'Диаграмма последовательности', draw: drawSequence },
  { file: 'communication', title: 'Диаграмма коммуникации', draw: drawCommunication },
  { file: 'interaction-overview', title: 'Обзорная диаграмма взаимодействия', draw: drawInteractionOverview },
  { file: 'timing', title: 'Диаграмма синхронизации', draw: drawTiming },
]
