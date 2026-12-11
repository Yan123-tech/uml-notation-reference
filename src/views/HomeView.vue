<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import { groups, pages } from '../data/diagrams'
import { site } from '../data/site'

const router = useRouter()

function open(slug: string) {
  router.push(`/diagram/${slug}`)
}
</script>

<template>
  <div class="home-sheet mx-auto w-full max-w-[1120px] px-5 py-10 sm:px-8">
    <header class="mb-9 border-b border-line pb-7">
      <p class="eyebrow">Справочник · {{ site.edition }}</p>
      <h1 class="mt-3 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[34px]">
        Виды UML-диаграмм
      </h1>
      <p class="mt-3 max-w-[640px] text-[15px] leading-[1.7] text-muted">
        Четырнадцать канонических видов UML: что каждый моделирует, когда его выбирают и как построить схему по
        текстовому условию без инструментов.
      </p>
    </header>

    <section v-for="group in groups" :key="group.id" class="mb-9 last:mb-0">
      <div class="mb-3 flex items-baseline justify-between gap-4">
        <h2 class="text-[13px] font-semibold tracking-[0.01em] text-ink">{{ group.title }}</h2>
        <span class="font-mono text-[10px] uppercase tracking-[0.06em] text-faint">
          {{ group.pages.length }} видов
        </span>
      </div>

      <div class="hidden lg:block">
      <DataTable
        :value="group.pages"
        data-key="slug"
        row-hover
        class="data-table"
        @row-click="(event) => open(event.data.slug)"
      >
        <Column header="Вид" :style="{ width: '29%' }">
          <template #body="{ data }">
            <RouterLink :to="`/diagram/${data.slug}`" class="cell-title" @click.stop>{{ data.title }}</RouterLink>
          </template>
        </Column>
        <Column header="Что моделирует" :style="{ width: '38%' }">
          <template #body="{ data }">{{ data.tagline }}</template>
        </Column>
        <Column header="Когда выбирать">
          <template #body="{ data }">{{ data.when }}</template>
        </Column>
      </DataTable>
      </div>

      <div class="lg:hidden">
        <RouterLink
          v-for="page in group.pages"
          :key="page.slug"
          :to="`/diagram/${page.slug}`"
          class="block border-b border-line py-3.5 first:border-t"
        >
          <span class="cell-title">{{ page.title }}</span>
          <p class="mt-1 text-[13px] leading-[1.55] text-muted">{{ page.tagline }}</p>
          <p class="mt-1 text-[12px] leading-[1.5] text-faint">{{ page.when }}</p>
        </RouterLink>
      </div>
    </section>

    <p class="mt-9 max-w-[720px] border-t border-line pt-5 text-[12.5px] leading-relaxed text-faint">
      Каждый раздел построен по одному шаблону: суть, алгоритм перед рисованием, справочник элементов нотации,
      сквозной пример с разбором и типичные ошибки на бумаге. Всего {{ pages.length }} видов.
    </p>
  </div>
</template>
