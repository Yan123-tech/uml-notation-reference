/**
 * Фигуры нотации для карточек справочника.
 * Каждая фигура — набор примитивов во viewBox 180×64, который NotationGlyph.vue
 * превращает в inline SVG. Единый стиль: stroke #111827, 1.5 px, заливка #FFFFFF,
 * пунктир 5,4.
 */
export type Fill = 'paper' | 'ink' | 'none'
export type Marker = 'inherit' | 'open' | 'filled' | 'comp' | 'aggr'
export type Anchor = 'start' | 'middle' | 'end'

export type Prim =
  | { k: 'rect'; x: number; y: number; w: number; h: number; rx?: number; fill?: Fill; dash?: boolean; sw?: number }
  | { k: 'line'; x1: number; y1: number; x2: number; y2: number; dash?: boolean; end?: Marker; start?: Marker; sw?: number }
  | { k: 'path'; d: string; fill?: Fill; dash?: boolean; end?: Marker; start?: Marker; sw?: number }
  | { k: 'ellipse'; cx: number; cy: number; rx: number; ry: number; fill?: Fill; dash?: boolean }
  | { k: 'circle'; cx: number; cy: number; r: number; fill?: Fill; sw?: number }
  | { k: 'poly'; points: string; fill?: Fill; dash?: boolean }
  | { k: 'text'; x: number; y: number; s: string; size?: number; anchor?: Anchor; italic?: boolean; mono?: boolean; weight?: number; muted?: boolean; underline?: boolean }

const rect = (x: number, y: number, w: number, h: number, o: { rx?: number; fill?: Fill; dash?: boolean; sw?: number } = {}): Prim => ({
  k: 'rect', x, y, w, h, ...o,
})
const line = (x1: number, y1: number, x2: number, y2: number, o: { dash?: boolean; end?: Marker; start?: Marker; sw?: number } = {}): Prim => ({
  k: 'line', x1, y1, x2, y2, ...o,
})
const path = (d: string, o: { fill?: Fill; dash?: boolean; end?: Marker; start?: Marker; sw?: number } = {}): Prim => ({
  k: 'path', d, ...o,
})
const ellipse = (cx: number, cy: number, rx: number, ry: number, o: { fill?: Fill; dash?: boolean } = {}): Prim => ({
  k: 'ellipse', cx, cy, rx, ry, ...o,
})
const circle = (cx: number, cy: number, r: number, o: { fill?: Fill; sw?: number } = {}): Prim => ({
  k: 'circle', cx, cy, r, ...o,
})
const poly = (points: string, o: { fill?: Fill; dash?: boolean } = {}): Prim => ({ k: 'poly', points, ...o })
const text = (
  x: number,
  y: number,
  s: string,
  o: { size?: number; anchor?: Anchor; italic?: boolean; mono?: boolean; weight?: number; muted?: boolean; underline?: boolean } = {}
): Prim => ({ k: 'text', x, y, s, ...o })

/** Короткая подпись внутри фигуры. */
const label = (x: number, y: number, s: string, size = 10) => text(x, y, s, { size })

/** Прямоугольник с подписью по центру. */
const boxLabel = (x: number, y: number, w: number, h: number, s: string, o: { size?: number; italic?: boolean; rx?: number } = {}): Prim[] => [
  rect(x, y, w, h, { rx: o.rx }),
  text(x + w / 2, y + h / 2, s, { size: o.size ?? 10, ...(o.italic ? { italic: true } : {}) }),
]

/** Актёр: голова, корпус, руки, ноги. */
const actor = (cx: number, top: number, s = 6): Prim[] => [
  circle(cx, top, s),
  line(cx, top + s, cx, top + s + 16),
  line(cx - 12, top + s + 8, cx + 12, top + s + 8),
  line(cx, top + s + 16, cx - 9, top + s + 27),
  line(cx, top + s + 16, cx + 9, top + s + 27),
]

export const glyphs: Record<string, Prim[]> = {
  // ─── Диаграмма использования ─────────────────────────────────────────────
  actor: [...actor(90, 12), label(90, 54, 'Роль')],
  'actor-class': [
    rect(52, 12, 76, 36),
    text(90, 25, '«actor»', { size: 8, italic: true }),
    text(90, 39, 'Администратор', { size: 9 }),
  ],
  usecase: [ellipse(90, 32, 64, 20), label(90, 32, 'Записаться')],
  'system-boundary': [
    rect(12, 8, 156, 48),
    text(22, 20, 'Система', { size: 8, weight: 500, anchor: 'start' }),
    ellipse(100, 38, 40, 11),
    text(100, 38, 'Цель', { size: 9 }),
  ],
  'uc-association': [
    ...actor(34, 14, 5),
    ellipse(132, 32, 38, 15),
    text(132, 32, 'Цель', { size: 9 }),
    line(46, 32, 94, 32),
  ],
  'uc-generalization': [
    ...boxLabel(6, 20, 62, 24, 'Ассистент', { size: 8 }),
    ...boxLabel(112, 20, 62, 24, 'Преподаватель', { size: 8 }),
    line(68, 32, 112, 32, { end: 'inherit' }),
  ],
  'uc-include': [
    ellipse(36, 38, 30, 12),
    text(36, 38, 'Заказ', { size: 8 }),
    ellipse(144, 38, 30, 12),
    text(144, 38, 'Проверка', { size: 8 }),
    line(68, 38, 112, 38, { dash: true, end: 'open' }),
    text(90, 16, '«include»', { size: 8 }),
  ],
  'uc-extend': [
    ellipse(36, 38, 30, 12),
    text(36, 38, 'Заказ', { size: 8 }),
    ellipse(144, 38, 30, 12),
    text(144, 38, 'Уведомление', { size: 7.5 }),
    line(112, 38, 68, 38, { dash: true, end: 'open' }),
    text(90, 16, '«extend»', { size: 8 }),
  ],
  'uc-abstract': [
    ellipse(90, 32, 64, 20),
    text(90, 32, 'Сформировать отчёт', { size: 9, italic: true }),
  ],

  // ─── Диаграмма деятельности ──────────────────────────────────────────────
  action: [...boxLabel(26, 20, 128, 24, 'Проверить заявку', { rx: 6 })],
  'action-call': [
    rect(20, 20, 140, 24, { rx: 6 }),
    text(80, 32, 'Проверить заявку', { size: 10 }),
    line(138, 34, 138, 42),
    line(142, 34, 142, 42),
    line(146, 34, 146, 42),
    line(138, 42, 146, 42),
  ],
  initial: [circle(90, 32, 7, { fill: 'ink' })],
  'activity-final': [circle(90, 32, 11), circle(90, 32, 6, { fill: 'ink' })],
  'flow-final': [
    circle(90, 32, 11),
    line(84, 26, 96, 38, { sw: 1.5 }),
    line(96, 26, 84, 38, { sw: 1.5 }),
  ],
  decision: [
    poly('90,8 154,32 90,56 26,32'),
    text(90, 32, 'свободен?', { size: 8 }),
    text(160, 22, '[да]', { size: 8 }),
    text(160, 44, '[нет]', { size: 8 }),
    line(26, 32, 6, 32, { end: 'open' }),
  ],
  merge: [
    poly('90,10 146,32 90,54 34,32'),
    line(6, 22, 62, 22, { end: 'open' }),
    line(6, 42, 62, 42, { end: 'open' }),
    line(146, 32, 172, 32),
  ],
  fork: [
    rect(34, 29, 112, 6, { fill: 'ink', sw: 1 }),
    line(90, 8, 90, 29, { end: 'filled' }),
    line(58, 35, 58, 52, { end: 'filled' }),
    line(122, 35, 122, 52, { end: 'filled' }),
  ],
  join: [
    line(58, 8, 58, 29, { end: 'filled' }),
    line(122, 8, 122, 29, { end: 'filled' }),
    rect(34, 29, 112, 6, { fill: 'ink', sw: 1 }),
    line(90, 35, 90, 54, { end: 'filled' }),
  ],
  partition: [
    rect(6, 8, 168, 48),
    line(6, 22, 174, 22),
    line(90, 22, 90, 56),
    text(48, 15, 'Студент', { size: 8, weight: 500 }),
    text(132, 15, 'Система', { size: 8, weight: 500 }),
    rect(16, 30, 58, 16, { rx: 4 }),
    text(45, 38, 'Действие', { size: 7.5 }),
    rect(100, 30, 64, 16, { rx: 4 }),
    text(132, 38, 'Проверка', { size: 7.5 }),
  ],
  'object-node': [rect(34, 20, 112, 24), label(90, 32, 'запись : Запись', 8)],
  pin: [
    rect(38, 20, 104, 24, { rx: 6 }),
    text(90, 32, 'Действие', { size: 9 }),
    rect(30, 26, 8, 12),
    rect(142, 26, 8, 12),
  ],
  'signal-send': [
    poly('30,20 124,20 148,32 124,44 30,44'),
    text(82, 32, 'Сигнал', { size: 9 }),
  ],
  'signal-receive': [
    poly('150,20 56,20 32,32 56,44 150,44'),
    text(96, 32, 'Сигнал', { size: 9 }),
  ],
  connector: [
    circle(90, 32, 11),
    text(90, 32, 'A', { size: 9 }),
    line(18, 32, 79, 32),
    line(101, 32, 162, 32),
  ],
  expansion: [
    rect(18, 14, 144, 36, { rx: 8, dash: true }),
    text(24, 24, '«iterative»', { size: 7.5, italic: true, anchor: 'start' }),
    rect(40, 28, 44, 16, { rx: 4 }),
    text(62, 36, 'Проверка', { size: 7.5 }),
    line(84, 36, 96, 36, { end: 'filled' }),
    rect(100, 28, 44, 16, { rx: 4 }),
    text(122, 36, 'Запись', { size: 7.5 }),
  ],

  // ─── Диаграмма классов ───────────────────────────────────────────────────
  'class-name': [...boxLabel(42, 10, 96, 44, 'Заказ', { size: 11 })],
  'class-attributes': [
    rect(24, 6, 132, 52),
    text(90, 18, 'Заказ', { size: 10 }),
    line(24, 26, 156, 26),
    text(32, 38, '+ номер: String', { size: 8, anchor: 'start' }),
    text(32, 50, '+ статус: Статус', { size: 8, anchor: 'start' }),
  ],
  'class-operations': [
    rect(24, 6, 132, 52),
    text(90, 18, 'Заказ', { size: 10 }),
    line(24, 26, 156, 26),
    text(32, 40, '+ оформить()', { size: 8, anchor: 'start' }),
    text(32, 52, '− рассчитать(): Сумма', { size: 8, anchor: 'start' }),
  ],
  'class-abstract': [
    rect(24, 12, 132, 40),
    text(90, 32, 'Пользователь', { size: 10, italic: true }),
  ],
  'class-association': [
    ...boxLabel(6, 20, 56, 26, 'Студент', { size: 8 }),
    ...boxLabel(118, 20, 56, 26, 'Запись', { size: 8 }),
    line(62, 33, 118, 33),
    text(66, 16, '1', { size: 8 }),
    text(112, 16, '0..*', { size: 8 }),
    text(90, 52, 'создаёт', { size: 8 }),
  ],
  'class-aggregation': [
    ...boxLabel(6, 20, 56, 26, 'Команда', { size: 8 }),
    ...boxLabel(118, 20, 56, 26, 'Игрок', { size: 8 }),
    line(62, 33, 118, 33, { start: 'aggr' }),
    text(66, 16, '1', { size: 8 }),
    text(112, 16, '0..*', { size: 8 }),
  ],
  'class-composition': [
    ...boxLabel(6, 20, 56, 26, 'Заказ', { size: 8 }),
    ...boxLabel(118, 20, 56, 26, 'Позиция', { size: 8 }),
    line(62, 33, 118, 33, { start: 'comp' }),
    text(66, 16, '1', { size: 8 }),
    text(112, 16, '1..*', { size: 8 }),
  ],
  'class-generalization': [
    ...boxLabel(31, 4, 118, 20, 'Пользователь', { size: 8 }),
    ...boxLabel(31, 44, 118, 20, 'Преподаватель', { size: 7.5 }),
    line(90, 44, 90, 24, { end: 'inherit' }),
  ],
  'class-dependency': [
    ...boxLabel(4, 20, 62, 26, 'Сервис', { size: 8 }),
    ...boxLabel(114, 20, 62, 26, 'Шлюз', { size: 8 }),
    line(66, 33, 114, 33, { dash: true, end: 'open' }),
    text(90, 22, '«use»', { size: 8 }),
  ],
  'class-realization': [
    ...boxLabel(4, 20, 64, 26, 'MailSender', { size: 8 }),
    rect(112, 14, 64, 38),
    text(144, 26, '«interface»', { size: 7, italic: true }),
    text(144, 38, 'Sender', { size: 8, italic: true }),
    line(68, 33, 112, 33, { dash: true, end: 'inherit' }),
  ],
  'class-interface': [
    rect(46, 10, 88, 44),
    text(90, 23, '«interface»', { size: 7.5, italic: true }),
    text(90, 37, 'NotificationSender', { size: 8, italic: true }),
  ],
  'class-enum': [
    rect(36, 6, 108, 52),
    text(90, 19, '«enumeration»', { size: 7.5, italic: true }),
    text(90, 31, 'СтатусЗаписи', { size: 8.5 }),
    line(36, 38, 144, 38),
    text(44, 50, 'создана, подтверждена', { size: 7.5, anchor: 'start' }),
  ],
  'class-constraint': [
    rect(10, 18, 74, 28),
    text(47, 32, 'Заказ', { size: 9 }),
    path('M96,18 L96,46 L118,46', { dash: true }),
    text(114, 30, '{позиций ≥ 1}', { size: 7.5, anchor: 'start' }),
  ],
  'class-note': [
    path('M30,10 L140,10 L140,44 L120,54 L30,54 Z'),
    path('M140,44 L120,44 L120,54'),
    text(35, 24, 'Оплаченный заказ', { size: 8, anchor: 'start' }),
    text(35, 36, 'нельзя изменить', { size: 8, anchor: 'start' }),
  ],
  'class-assoc-class': [
    ...boxLabel(4, 8, 52, 20, 'Студент', { size: 8 }),
    ...boxLabel(124, 8, 52, 20, 'Курс', { size: 8 }),
    line(56, 18, 124, 18),
    line(90, 18, 90, 38, { dash: true }),
    rect(52, 38, 76, 20),
    text(90, 48, 'ЗаписьНаКурс', { size: 8 }),
  ],

  // ─── Диаграмма объектов ──────────────────────────────────────────────────
  object: [
    rect(36, 16, 108, 32),
    text(90, 32, 'записьИванова : Запись', { size: 8, underline: true }),
  ],
  'object-anon': [rect(48, 16, 84, 32), text(90, 32, ': Запись', { size: 9, underline: true })],
  'object-slot': [
    rect(18, 6, 144, 52),
    text(90, 20, 'запись : Запись', { size: 8.5, underline: true }),
    line(18, 26, 162, 26),
    text(26, 38, 'статус = подтверждена', { size: 8, anchor: 'start' }),
    text(26, 50, 'создана = 2026-09-13', { size: 8, anchor: 'start' }),
  ],
  'object-link': [
    ...boxLabel(4, 20, 58, 26, 'студент', { size: 8 }),
    ...boxLabel(118, 20, 58, 26, 'запись', { size: 8 }),
    line(62, 33, 118, 33),
    text(90, 22, 'создал', { size: 8 }),
  ],

  // ─── Диаграмма пакетов ───────────────────────────────────────────────────
  package: [
    path('M20,18 L20,10 L66,10 L76,22 L160,22 L160,54 L20,54 Z'),
    text(90, 40, 'Приложение', { size: 10 }),
  ],
  'package-nested': [
    path('M8,18 L8,8 L48,8 L56,18 L172,18 L172,56 L8,56 Z'),
    path('M28,30 L28,24 L58,24 L64,32 L136,32 L136,50 L28,50 Z'),
    text(44, 21, 'Домен', { size: 7.5, anchor: 'start' }),
    text(82, 43, 'Заказы', { size: 8 }),
  ],
  'package-dependency': [
    path('M6,18 L6,10 L38,10 L46,20 L72,20 L72,48 L6,48 Z'),
    path('M110,18 L110,10 L142,10 L150,20 L176,20 L176,48 L110,48 Z'),
    line(74, 33, 108, 33, { dash: true, end: 'open' }),
    text(90, 22, '«use»', { size: 7.5 }),
  ],
  'package-import': [
    path('M6,18 L6,10 L38,10 L46,20 L72,20 L72,48 L6,48 Z'),
    path('M110,18 L110,10 L142,10 L150,20 L176,20 L176,48 L110,48 Z'),
    line(74, 40, 108, 40, { dash: true, end: 'open' }),
    text(90, 30, '«import»', { size: 7.5 }),
  ],
  'package-merge': [
    path('M6,18 L6,10 L38,10 L46,20 L72,20 L72,48 L6,48 Z'),
    path('M110,18 L110,10 L142,10 L150,20 L176,20 L176,48 L110,48 Z'),
    line(74, 33, 108, 33, { dash: true, end: 'open' }),
    text(90, 22, '«merge»', { size: 7.5 }),
  ],

  // ─── Диаграмма компонентов ───────────────────────────────────────────────
  component: [
    rect(32, 12, 104, 40),
    text(84, 26, '«component»', { size: 7.5, italic: true }),
    text(84, 40, 'API записи', { size: 9 }),
    rect(126, 20, 14, 10),
    line(132, 20, 132, 15),
    line(139, 20, 139, 15),
  ],
  'component-external': [
    rect(24, 12, 120, 40),
    text(84, 25, '«externalService»', { size: 7, italic: true }),
    text(84, 40, 'Сервис входа', { size: 9 }),
    rect(134, 20, 14, 10),
    line(140, 20, 140, 15),
    line(147, 20, 147, 15),
  ],
  lollipop: [
    rect(10, 20, 74, 24),
    text(47, 32, 'Компонент', { size: 8 }),
    line(84, 32, 120, 32),
    circle(130, 32, 9),
    text(148, 32, 'API', { size: 8 }),
  ],
  socket: [
    rect(96, 20, 74, 24),
    text(133, 32, 'Компонент', { size: 8 }),
    line(96, 32, 66, 32),
    path('M66,20 A12,12 0 0 0 66,44', { fill: 'paper' }),
    text(28, 32, 'API', { size: 8 }),
  ],
  assembly: [
    circle(60, 32, 9),
    path('M108,20 A12,12 0 0 1 108,44', { fill: 'paper' }),
    line(69, 32, 108, 32),
    text(60, 54, 'предоставляет', { size: 7 }),
    text(108, 54, 'требует', { size: 7 }),
  ],
  'component-port': [
    rect(30, 12, 110, 40),
    text(85, 32, 'Компонент', { size: 9 }),
    rect(136, 26, 10, 10),
    text(146, 22, 'порт', { size: 7.5, anchor: 'start' }),
    line(146, 31, 170, 31),
  ],
  'component-dependency': [
    rect(4, 18, 62, 28),
    text(35, 32, 'Клиент', { size: 8 }),
    rect(114, 18, 62, 28),
    text(145, 32, 'Шлюз', { size: 8 }),
    line(66, 32, 114, 32, { dash: true, end: 'open' }),
    text(90, 22, '«use»', { size: 7.5 }),
  ],

  // ─── Внутренняя структура ────────────────────────────────────────────────
  'structured-classifier': [
    rect(8, 8, 164, 48),
    rect(8, 8, 72, 18),
    text(44, 18, 'BookingService', { size: 8 }),
    rect(28, 34, 54, 16),
    text(55, 42, 'часть', { size: 7.5 }),
  ],
  part: [
    rect(8, 8, 164, 48),
    rect(24, 26, 66, 20),
    text(57, 36, 'handler : H', { size: 8 }),
    rect(108, 26, 50, 20),
    text(133, 36, 'repo : R', { size: 8 }),
  ],
  port: [
    rect(28, 8, 124, 48),
    rect(24, 28, 8, 8),
    text(56, 55, 'порт', { size: 7.5 }),
    line(6, 32, 24, 32),
  ],
  delegation: [
    rect(28, 8, 124, 48),
    rect(22, 28, 8, 8),
    rect(54, 24, 70, 20),
    line(30, 32, 54, 32, { end: 'open' }),
    text(42, 24, 'делегирование', { size: 6.5 }),
  ],
  'assembly-connector': [
    rect(10, 8, 60, 28),
    text(40, 22, 'A', { size: 9 }),
    rect(110, 8, 60, 28),
    text(140, 22, 'B', { size: 9 }),
    circle(40, 52, 7),
    path('M96,52 A10,10 0 0 1 96,36', { fill: 'paper' }),
    line(47, 52, 96, 52),
    line(40, 36, 40, 45),
    line(90, 36, 90, 36),
  ],
  'port-interfaces': [
    rect(30, 8, 100, 48),
    rect(26, 28, 8, 8),
    line(6, 32, 26, 32),
    circle(6, 32, 7),
    line(138, 32, 156, 32),
    path('M156,24 A8,8 0 0 1 156,40', { fill: 'paper' }),
  ],

  // ─── Диаграмма развёртывания ─────────────────────────────────────────────
  node: [
    path('M24,20 L148,20 L160,12 L36,12 Z'),
    path('M24,20 L24,52 L148,52 L148,20'),
    path('M148,20 L160,12 L160,44 L148,52'),
    text(82, 36, 'Узел', { size: 9 }),
  ],
  'node-device': [
    path('M18,20 L142,20 L154,12 L30,12 Z'),
    path('M18,20 L18,54 L142,54 L142,20'),
    path('M142,20 L154,12 L154,46 L142,54'),
    text(76, 30, '«device»', { size: 7, italic: true }),
    text(76, 44, 'Сервер', { size: 9 }),
  ],
  'node-env': [
    path('M18,20 L142,20 L154,12 L30,12 Z'),
    path('M18,20 L18,54 L142,54 L142,20'),
    path('M142,20 L154,12 L154,46 L142,54'),
    text(76, 29, '«executionEnvironment»', { size: 6, italic: true }),
    text(76, 44, 'JVM', { size: 9 }),
  ],
  'node-nested': [
    path('M12,16 L152,16 L164,8 L24,8 Z'),
    path('M12,16 L12,56 L152,56 L152,16'),
    path('M152,16 L164,8 L164,48 L152,56'),
    path('M30,28 L102,28 L110,22 L38,22 Z'),
    path('M30,28 L30,46 L102,46 L102,28'),
    path('M102,28 L110,22 L110,40 L102,46'),
    text(64, 40, 'JVM', { size: 8 }),
  ],
  artifact: [
    rect(26, 12, 128, 40),
    path('M130,12 L144,12 L144,26 L130,26 Z'),
    path('M130,19 L144,19'),
    text(84, 30, '«artifact»', { size: 7.5, italic: true }),
    text(84, 43, 'booking.jar', { size: 8.5 }),
  ],
  deploy: [
    ...boxLabel(6, 12, 54, 40, 'Узел', { size: 8 }),
    rect(96, 20, 72, 26),
    text(132, 33, 'app.jar', { size: 8 }),
    line(60, 32, 96, 32, { dash: true, end: 'open' }),
    text(78, 22, '«deploy»', { size: 6.5 }),
  ],
  manifest: [
    rect(4, 20, 58, 26),
    text(33, 33, 'artifact', { size: 8 }),
    rect(118, 20, 58, 26),
    text(147, 33, 'component', { size: 7.5 }),
    line(62, 33, 118, 33, { dash: true, end: 'open' }),
    text(90, 22, '«manifest»', { size: 6.5 }),
  ],
  'comm-path': [
    ...boxLabel(4, 20, 56, 26, 'Клиент', { size: 8 }),
    ...boxLabel(120, 20, 56, 26, 'Сервер', { size: 8 }),
    line(60, 33, 120, 33),
    text(90, 22, 'HTTPS', { size: 8 }),
    text(90, 50, '1..*', { size: 7.5 }),
  ],
  'deploy-spec': [
    rect(6, 12, 74, 40),
    text(43, 26, '«artifact»', { size: 7, italic: true }),
    text(43, 40, 'app.jar', { size: 8 }),
    rect(104, 20, 66, 24),
    text(137, 32, '{replicas=2}', { size: 7.5 }),
    line(80, 32, 104, 32, { dash: true }),
  ],

  // ─── Профиль ─────────────────────────────────────────────────────────────
  'profile-package': [
    path('M16,20 L16,8 L70,8 L80,20 L164,20 L164,56 L16,56 Z'),
    text(90, 30, '«profile»', { size: 7.5, italic: true }),
    text(90, 44, 'Архитектура ИС', { size: 8.5 }),
  ],
  stereotype: [
    rect(22, 6, 136, 52),
    text(90, 19, '«stereotype»', { size: 7.5, italic: true }),
    text(90, 32, 'externalService', { size: 9 }),
    line(22, 39, 158, 39),
    text(30, 51, '+ provider: String', { size: 7.5, anchor: 'start' }),
  ],
  metaclass: [
    rect(30, 12, 120, 40),
    text(90, 26, '«metaclass»', { size: 7.5, italic: true }),
    text(90, 40, 'Component', { size: 9 }),
  ],
  extension: [
    ...boxLabel(2, 16, 62, 32, '«stereotype»', { size: 7 }),
    ...boxLabel(116, 16, 62, 32, '«metaclass»', { size: 7 }),
    line(64, 32, 116, 32, { end: 'filled' }),
    text(90, 22, '«extension»', { size: 7 }),
  ],
  'tagged-value': [
    rect(14, 4, 152, 56),
    text(90, 17, '«externalService»', { size: 7, italic: true }),
    text(90, 30, 'Сервис входа', { size: 8.5 }),
    text(90, 46, '{provider = "ITMO ID"}', { size: 6.8, mono: true }),
  ],
  'applied-stereotype': [
    rect(24, 12, 132, 40),
    text(90, 26, '«externalService»', { size: 7.5, italic: true }),
    text(90, 39, 'Сервис входа', { size: 9 }),
  ],

  // ─── Диаграмма состояний ─────────────────────────────────────────────────
  state: [...boxLabel(34, 14, 112, 36, 'Ожидает оплаты', { rx: 10 })],
  'state-internal': [
    rect(20, 6, 140, 52, { rx: 10 }),
    text(90, 18, 'Ожидает оплаты', { size: 9 }),
    line(20, 24, 160, 24),
    text(28, 36, 'entry / уведомить', { size: 7.5, anchor: 'start' }),
    text(28, 48, 'do / напомнить', { size: 7.5, anchor: 'start' }),
  ],
  'state-initial': [circle(90, 32, 7, { fill: 'ink' })],
  'state-final': [circle(90, 32, 11), circle(90, 32, 6, { fill: 'ink' })],
  'state-transition': [
    ...boxLabel(2, 14, 58, 36, 'Ожидает', { rx: 8, size: 8 }),
    ...boxLabel(120, 14, 58, 36, 'Оплачен', { rx: 8, size: 8 }),
    line(60, 32, 120, 32, { end: 'filled' }),
    text(90, 20, 'оплатить [сумма > 0] / уведомить', { size: 6.5 }),
  ],
  'state-choice': [
    poly('90,10 146,32 90,54 34,32'),
    text(90, 32, '?', { size: 9 }),
  ],
  'state-composite': [
    rect(24, 6, 132, 52, { rx: 10 }),
    text(90, 18, 'Обрабатывается', { size: 8.5 }),
    line(24, 24, 156, 24),
    ...boxLabel(36, 30, 50, 18, 'Проверка', { rx: 5, size: 7 }),
    ...boxLabel(94, 30, 54, 18, 'Согласование', { rx: 5, size: 6.5 }),
  ],
  'state-entrypoint': [
    rect(30, 8, 124, 46, { rx: 10 }),
    text(92, 22, 'Составное', { size: 8 }),
    circle(30, 26, 3, { fill: 'ink' }),
    line(8, 26, 30, 26, { end: 'filled' }),
  ],
  'state-history': [
    rect(40, 10, 100, 44, { rx: 10 }),
    circle(90, 32, 12),
    text(90, 32, 'H*', { size: 10, italic: true }),
  ],
  'state-internal-transition': [
    rect(20, 6, 140, 52, { rx: 10 }),
    text(90, 18, 'Ожидает оплаты', { size: 8.5 }),
    line(20, 24, 160, 24),
    text(30, 38, 'напомнить [срок > 3 дн]', { size: 6.5, anchor: 'start' }),
    text(30, 49, '/ отправить уведомление', { size: 6.5, anchor: 'start' }),
  ],
  'state-terminate': [
    ...boxLabel(6, 14, 78, 36, 'Оплачен', { rx: 8, size: 8 }),
    line(84, 32, 116, 32, { end: 'filled' }),
    line(116, 20, 140, 44, { sw: 2 }),
    line(140, 20, 116, 44, { sw: 2 }),
  ],

  // ─── Диаграмма последовательности ────────────────────────────────────────
  lifeline: [
    rect(66, 6, 48, 18),
    text(90, 15, ': Объект', { size: 8 }),
    line(90, 24, 90, 60, { dash: true }),
  ],
  activation: [
    rect(66, 6, 48, 18),
    text(90, 15, ': Сервис', { size: 8 }),
    line(90, 24, 90, 60, { dash: true }),
    rect(85, 28, 10, 26),
  ],
  'msg-sync': [
    line(40, 6, 40, 58, { dash: true }),
    line(120, 6, 120, 58, { dash: true }),
    line(40, 30, 120, 30, { end: 'filled' }),
    text(80, 22, 'вызвать()', { size: 7.5 }),
  ],
  'msg-async': [
    line(40, 6, 40, 58, { dash: true }),
    line(120, 6, 120, 58, { dash: true }),
    line(40, 30, 120, 30, { end: 'open' }),
    text(80, 22, 'отправить()', { size: 7.5 }),
  ],
  'msg-reply': [
    line(40, 6, 40, 58, { dash: true }),
    line(120, 6, 120, 58, { dash: true }),
    line(120, 30, 40, 30, { dash: true, end: 'open' }),
    text(80, 22, 'результат', { size: 7.5 }),
  ],
  'msg-create': [
    line(40, 6, 40, 58, { dash: true }),
    rect(100, 38, 58, 18),
    text(129, 47, ': Запись', { size: 8 }),
    line(40, 38, 100, 38, { end: 'filled' }),
    text(70, 30, 'create', { size: 7 }),
  ],
  'msg-destroy': [
    line(40, 6, 40, 58, { dash: true }),
    line(120, 6, 120, 46, { dash: true }),
    line(40, 30, 120, 30, { end: 'filled' }),
    line(114, 46, 126, 58),
    line(126, 46, 114, 58),
  ],
  'msg-self': [
    line(90, 6, 90, 58, { dash: true }),
    path('M90,22 L116,22 L116,38 L94,38', { end: 'filled' }),
    text(120, 20, 'проверить()', { size: 7, anchor: 'start' }),
  ],
  'frag-alt': [
    rect(10, 8, 160, 48),
    path('M10,8 L40,8 L48,20 L10,20 Z'),
    text(14, 14, 'alt', { size: 7, italic: true, anchor: 'start' }),
    text(16, 30, '[свободен]', { size: 7, anchor: 'start' }),
    line(10, 36, 170, 36, { dash: true, sw: 1 }),
    text(16, 48, '[занят]', { size: 7, anchor: 'start' }),
  ],
  'frag-loop': [
    rect(10, 8, 160, 48),
    path('M10,8 L40,8 L48,20 L10,20 Z'),
    text(14, 14, 'loop', { size: 7, italic: true, anchor: 'start' }),
    text(16, 30, '(1..*)', { size: 7, anchor: 'start' }),
    line(16, 44, 164, 44, { end: 'filled' }),
  ],
  'seq-ref': [
    rect(14, 12, 152, 40),
    path('M14,12 L42,12 L50,24 L14,24 Z'),
    text(18, 18, 'ref', { size: 7, italic: true, anchor: 'start' }),
    text(90, 38, 'Проверить оплату', { size: 8 }),
  ],
  'msg-found': [
    line(60, 6, 60, 58, { dash: true }),
    circle(30, 30, 7),
    line(37, 30, 60, 30, { end: 'filled' }),
    text(60, 50, 'найдено', { size: 7, anchor: 'start' }),
  ],
  'seq-invariant': [
    line(80, 6, 80, 58, { dash: true }),
    rect(30, 24, 100, 18, { dash: true }),
    text(80, 33, '{status = оплачен}', { size: 7, mono: true }),
  ],

  // ─── Диаграмма коммуникации ──────────────────────────────────────────────
  'comm-object': [rect(46, 14, 88, 30), text(90, 29, ': Сервис', { size: 9, underline: true })],
  'comm-link': [
    ...boxLabel(0, 20, 46, 24, ': А', { size: 8 }),
    ...boxLabel(134, 20, 46, 24, ': Б', { size: 8 }),
    line(46, 32, 134, 32, { end: 'filled' }),
    text(90, 18, '1: создать()', { size: 7.5 }),
  ],
  'comm-nested': [
    ...boxLabel(0, 20, 46, 24, ': А', { size: 8 }),
    ...boxLabel(134, 20, 46, 24, ': Б', { size: 8 }),
    line(46, 32, 134, 32, { end: 'filled' }),
    text(90, 18, '1.1: проверить()', { size: 7 }),
  ],
  'comm-condition': [
    ...boxLabel(0, 20, 46, 24, ': А', { size: 8 }),
    ...boxLabel(134, 20, 46, 24, ': Б', { size: 8 }),
    line(46, 32, 134, 32, { end: 'filled' }),
    text(90, 18, '[занят]: отказ', { size: 7.5 }),
  ],
  'comm-loop': [
    ...boxLabel(0, 20, 46, 24, ': А', { size: 8 }),
    ...boxLabel(134, 20, 46, 24, ': Б', { size: 8 }),
    line(46, 32, 134, 32, { end: 'filled' }),
    text(90, 18, '*[∀ позиции]', { size: 7.5 }),
  ],

  // ─── Обзорная диаграмма взаимодействия ───────────────────────────────────
  'sd-frame': [
    rect(8, 8, 164, 48),
    path('M8,8 L30,8 L36,18 L8,18 Z'),
    text(11, 13, 'sd', { size: 7, italic: true, anchor: 'start' }),
    text(90, 32, 'Сценарий', { size: 8.5 }),
    rect(46, 38, 88, 14),
    text(90, 45, 'ref Оплата', { size: 7 }),
  ],
  'ref-frame': [
    rect(10, 10, 74, 44),
    path('M10,10 L32,10 L38,20 L10,20 Z'),
    text(13, 15, 'ref', { size: 7, italic: true, anchor: 'start' }),
    text(47, 36, 'Проверка', { size: 7.5 }),
    rect(96, 10, 74, 44),
    path('M96,10 L118,10 L124,20 L96,20 Z'),
    text(99, 15, 'ref', { size: 7, italic: true, anchor: 'start' }),
    text(133, 36, 'Создание', { size: 7.5 }),
    line(84, 32, 96, 32, { end: 'filled' }),
  ],
  'overview-decision': [
    ...boxLabel(0, 20, 46, 24, 'ref A', { size: 7 }),
    poly('92,12 132,32 92,52 52,32'),
    text(92, 32, '?', { size: 9 }),
    line(46, 32, 52, 32),
    line(132, 32, 154, 14, { end: 'open' }),
    text(158, 12, '[да]', { size: 7, anchor: 'start' }),
    line(132, 32, 154, 50, { end: 'open' }),
    text(158, 48, '[нет]', { size: 7, anchor: 'start' }),
  ],
  'overview-flow': [
    ...boxLabel(44, 2, 92, 20, 'ref A', { size: 7.5 }),
    line(90, 22, 90, 40, { end: 'filled' }),
    text(96, 31, '[да]', { size: 7, anchor: 'start' }),
    ...boxLabel(44, 42, 92, 20, 'ref Б', { size: 7.5 }),
  ],
  'overview-fork': [
    rect(20, 29, 140, 6, { fill: 'ink', sw: 1 }),
    line(90, 8, 90, 29, { end: 'filled' }),
    rect(24, 40, 50, 18),
    text(49, 49, 'ref A', { size: 7 }),
    rect(104, 40, 50, 18),
    text(129, 49, 'ref Б', { size: 7 }),
    line(49, 35, 49, 40),
    line(129, 35, 129, 40),
  ],

  // ─── Диаграмма синхронизации ─────────────────────────────────────────────
  'time-lifeline': [
    text(6, 24, 'Запись', { size: 7.5, anchor: 'start' }),
    rect(56, 14, 40, 18),
    text(76, 23, 'Создана', { size: 7 }),
    rect(96, 14, 44, 18),
    text(118, 23, 'Оплачена', { size: 7 }),
    line(56, 42, 56, 54),
    line(140, 42, 140, 54),
    line(44, 54, 172, 54),
  ],
  'time-value': [
    text(6, 24, 'Доступ', { size: 7.5, anchor: 'start' }),
    rect(56, 14, 52, 18),
    text(82, 23, 'разрешён', { size: 7 }),
    rect(108, 14, 60, 18),
    text(138, 23, 'запрещён', { size: 7 }),
    line(56, 42, 56, 54),
    line(168, 42, 168, 54),
    line(44, 54, 172, 54),
  ],
  'time-event': [
    line(56, 8, 56, 56),
    line(96, 8, 96, 56),
    line(56, 20, 96, 20, { end: 'filled' }),
    text(76, 12, 'оплатить()', { size: 7 }),
  ],
  'time-constraint': [
    line(48, 24, 130, 24, { end: 'open', start: 'open' }),
    text(89, 14, '{t < 10 с}', { size: 7.5, mono: true }),
    line(48, 24, 48, 40, { dash: true }),
    line(130, 24, 130, 40, { dash: true }),
    line(40, 40, 140, 40),
  ],
  'duration-constraint': [
    line(40, 20, 140, 20, { end: 'open', start: 'open' }),
    text(90, 10, '{≤ 5 мин}', { size: 7.5, mono: true }),
    line(40, 20, 40, 38),
    line(140, 20, 140, 38),
    line(20, 38, 160, 38),
    line(50, 38, 50, 52, { end: 'filled' }),
    line(130, 38, 130, 52, { end: 'filled' }),
  ],
  'time-observation': [
    line(56, 8, 56, 56, { dash: true }),
    circle(56, 30, 4, { fill: 'ink' }),
    text(64, 34, '{t = 2 мин}', { size: 7.5, mono: true, anchor: 'start' }),
    line(40, 56, 100, 56),
  ],
}

export type GlyphId = keyof typeof glyphs
