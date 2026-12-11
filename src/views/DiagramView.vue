<script setup lang="ts">
import { computed, nextTick, onMounted, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Breadcrumb from 'primevue/breadcrumb'
import Card from 'primevue/card'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import Tag from 'primevue/tag'
import DiagramViewer from '../components/DiagramViewer.vue'
import NotationCard from '../components/NotationCard.vue'
import PageToc from '../components/PageToc.vue'
import RichText from '../components/RichText.vue'
import { findPage, groupTitles, neighbours } from '../data/diagrams'

const props = defineProps<{ slug: string }>()
const route = useRoute()

const page = computed(() => findPage(props.slug))
const nav = computed(() => neighbours(props.slug))

const crumbs = computed(() => {
  if (!page.value) return [{ label: 'Все диаграммы', route: '/' }]
  return [
    { label: 'Все диаграммы', route: '/' },
    { label: groupTitles[page.value.group] },
    { label: page.value.title },
  ]
})

const notationRows = computed(() =>
  (page.value?.notationTable?.rows ?? []).map((row) =>
    Object.fromEntries(row.map((cell, index) => [`c${index}`, cell]))
  )
)

const toc = [
  { id: 'sut', label: 'Суть' },
  { id: 'algoritm', label: 'Перед рисованием' },
  { id: 'notaciya', label: 'Элементы нотации' },
  { id: 'primer', label: 'Пример' },
  { id: 'oshibki', label: 'Ошибки' },
]

watchEffect(() => {
  document.title = page.value ? `${page.value.title} · UML` : 'Страница не найдена · UML'
})

onMounted(async () => {
  if (!route.hash) return
  await nextTick()
  document.querySelector(route.hash)?.scrollIntoView({ block: 'start' })
})
</script>

<template>
  <div v-if="page" class="page">
    <article class="article">
      <header class="mb-2">
        <Breadcrumb :model="crumbs" class="page-crumbs hidden sm:block">
          <template #item="{ item }">
            <RouterLink v-if="item.route" :to="item.route">{{ item.label }}</RouterLink>
            <span v-else class="p-breadcrumb-item-label">{{ item.label }}</span>
          </template>
          <template #separator><span class="p-breadcrumb-separator">/</span></template>
        </Breadcrumb>

        <RouterLink to="/" class="mobile-back sm:hidden">← Все диаграммы</RouterLink>

        <h1 class="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[34px]">
          {{ page.title }}
        </h1>
      </header>

      <section id="sut" class="scroll-mt-4">
        <h2 class="doc-h2"><span>Суть</span><span class="section-index">01</span></h2>
        <div class="space-y-3">
          <p v-for="(p, i) in page.essence" :key="i" class="doc-p max-w-[700px]">
            <RichText :text="p" />
          </p>
        </div>
      </section>

      <section id="algoritm" class="scroll-mt-4">
        <h2 class="doc-h2"><span>Перед рисованием</span><span class="section-index">02</span></h2>
        <ol class="space-y-3.5">
          <li v-for="(step, i) in page.algorithm" :key="i" class="flex gap-3">
            <span class="num-index">{{ String(i + 1).padStart(2, '0') }}</span>
            <p class="max-w-[720px] text-[14.5px] leading-[1.65] text-ink"><RichText :text="step" /></p>
          </li>
        </ol>
      </section>

      <section id="notaciya" class="scroll-mt-4">
        <h2 class="doc-h2"><span>Элементы нотации</span><span class="section-index">03</span></h2>
        <p v-if="page.notationIntro" class="doc-p mb-2 max-w-[700px]">
          <RichText :text="page.notationIntro" />
        </p>

        <div v-for="(section, si) in page.notation" :key="si" class="mt-8 first:mt-6">
          <h3 v-if="section.title" class="doc-h3">{{ section.title }}</h3>
          <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <NotationCard v-for="item in section.items" :key="item.title" :item="item" />
          </div>
        </div>

        <div v-if="page.notationTable" class="mt-9">
          <h3 class="doc-h3">{{ page.notationTable.title }}</h3>
          <DataTable :value="notationRows" class="data-table is-static" size="small">
            <Column
              v-for="(h, hi) in page.notationTable.head"
              :key="h"
              :field="`c${hi}`"
              :style="{ width: hi === 0 ? '32%' : undefined }"
            >
              <template #body="{ data }">
                <span :class="hi === 0 ? 'cell-mono' : ''"><RichText :text="data[`c${hi}`]" /></span>
              </template>
            </Column>
          </DataTable>
        </div>
      </section>

      <section id="primer" class="scroll-mt-4">
        <h2 class="doc-h2"><span>Сквозной пример</span><span class="section-index">04</span></h2>

        <div
          v-for="(example, ei) in page.examples"
          :key="ei"
          :class="ei > 0 ? 'mt-12 border-t border-line pt-10' : ''"
        >
          <p v-if="example.label" class="eyebrow">{{ example.label }}</p>

          <Card class="task-card mt-3">
            <template #content>
              <p class="task-label">Условие задачи</p>
              <p class="task-text"><RichText :text="example.task" /></p>
            </template>
          </Card>

          <h3 class="doc-h3">Разбор текста</h3>
          <DataTable :value="example.mapping" class="data-table is-static" size="small">
            <Column field="phrase" header="Фраза из условия" :style="{ width: '46%' }">
              <template #body="{ data }">
                <span class="cell-strong"><RichText :text="data.phrase" /></span>
              </template>
            </Column>
            <Column field="element" header="Элемент диаграммы">
              <template #body="{ data }"><RichText :text="data.element" /></template>
            </Column>
          </DataTable>

          <h3 class="doc-h3">Готовая диаграмма</h3>
          <DiagramViewer :src="example.diagram.src" :alt="example.diagram.alt" :caption="example.diagram.caption" />

          <h3 class="doc-h3">Разбор решений</h3>
          <ul class="space-y-2.5">
            <li v-for="(decision, di) in example.decisions" :key="di" class="decision-item">
              <span class="decision-bullet" aria-hidden="true" />
              <p class="max-w-[720px] text-[14px] leading-[1.65] text-muted">
                <RichText :text="decision" />
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section id="oshibki" class="scroll-mt-4">
        <h2 class="doc-h2"><span>Типичные ошибки на бумаге</span><span class="section-index">05</span></h2>
        <ul class="mistake-list">
          <li v-for="(mistake, mi) in page.mistakes" :key="mi" class="mistake-item">
            <span class="num-index">{{ mi + 1 }}.</span>
            <p class="max-w-[740px] text-[14px] leading-[1.6] text-ink"><RichText :text="mistake" /></p>
          </li>
        </ul>
      </section>

      <section v-if="page.related?.length || page.examTopics?.length" class="mt-12 border-t border-line pt-6">
        <p class="eyebrow">Связанные разделы</p>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <RouterLink v-for="link in page.related" :key="link.slug" :to="`/diagram/${link.slug}`" class="related-chip">
            {{ link.label }}
          </RouterLink>
          <Tag
            v-if="page.examTopics?.length"
            severity="secondary"
            :value="`Вопросы к зачёту: № ${page.examTopics.join(', ')}`"
          />
        </div>
      </section>

      <nav class="mt-14 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label="Соседние разделы">
        <RouterLink v-if="nav.prev" :to="`/diagram/${nav.prev.slug}`" class="pager group">
          <span class="pager-label">Предыдущая</span>
          <span class="pager-title">← {{ nav.prev.title }}</span>
        </RouterLink>
        <RouterLink
          v-if="nav.next"
          :to="`/diagram/${nav.next.slug}`"
          class="pager group sm:col-start-2 sm:text-right"
        >
          <span class="pager-label">Следующая</span>
          <span class="pager-title">{{ nav.next.title }} →</span>
        </RouterLink>
      </nav>
    </article>

    <aside class="hidden w-[190px] shrink-0 py-9 min-[1150px]:block">
      <div class="toc-panel sticky top-24">
        <PageToc :items="toc" />
      </div>
    </aside>
  </div>

  <div v-else class="home-sheet mx-auto max-w-[860px] px-5 py-16">
    <p class="eyebrow">404</p>
    <h1 class="mt-3 text-[26px] font-semibold">Раздел не найден</h1>
    <p class="mt-3 text-[14px] leading-relaxed text-muted">
      Возможно, ссылка устарела. На главной странице перечислены все виды диаграмм справочника.
    </p>
    <RouterLink to="/" class="related-chip mt-5">К сводной таблице</RouterLink>
  </div>
</template>
