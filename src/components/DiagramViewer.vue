<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Dialog from 'primevue/dialog'
import PanCanvas from './PanCanvas.vue'

const props = defineProps<{ src: string; alt: string; caption: string }>()

const url = computed(() => `${import.meta.env.BASE_URL}diagrams/${props.src}`)

const inline = ref<InstanceType<typeof PanCanvas> | null>(null)
const full = ref<InstanceType<typeof PanCanvas> | null>(null)
const isFull = ref(false)
</script>

<template>
  <figure class="diagram-figure not-prose">
    <Card class="diagram-card">
      <template #header>
        <div class="viewer-toolbar">
          <span class="toolbar-label">UML 2.5</span>
          <div class="flex items-center gap-1">
            <Button
              icon="pi pi-plus"
              text
              severity="secondary"
              rounded
              size="small"
              aria-label="Приблизить"
              v-tooltip.top="'Приблизить'"
              @click="inline?.zoomIn()"
            />
            <Button
              icon="pi pi-minus"
              text
              severity="secondary"
              rounded
              size="small"
              aria-label="Отдалить"
              v-tooltip.top="'Отдалить'"
              @click="inline?.zoomOut()"
            />
            <Button label="Сброс" icon="pi pi-refresh" text severity="secondary" size="small" @click="inline?.reset()" />
            <Button
              label="На весь экран"
              icon="pi pi-expand"
              outlined
              severity="secondary"
              size="small"
              @click="isFull = true"
            />
          </div>
        </div>
      </template>
      <template #content>
        <PanCanvas ref="inline" :src="url" :alt="alt" />
      </template>
    </Card>
    <figcaption class="diagram-caption">{{ caption }}</figcaption>
  </figure>

  <Dialog
    v-model:visible="isFull"
    modal
    :draggable="false"
    :resizable="false"
    :header="'Просмотр диаграммы'"
    class="diagram-dialog"
    :style="{ width: '94vw', height: '94vh' }"
    :content-style="{ padding: '0', overflow: 'hidden' }"
  >
    <div class="flex h-full flex-col">
      <div class="viewer-toolbar border-b border-line px-3 py-2">
        <span class="toolbar-label">Масштаб</span>
        <div class="flex items-center gap-1">
          <Button
            icon="pi pi-plus"
            text
            severity="secondary"
            rounded
            size="small"
            aria-label="Приблизить"
            v-tooltip.top="'Приблизить'"
            @click="full?.zoomIn()"
          />
          <Button
            icon="pi pi-minus"
            text
            severity="secondary"
            rounded
            size="small"
            aria-label="Отдалить"
            v-tooltip.top="'Отдалить'"
            @click="full?.zoomOut()"
          />
          <Button label="Сброс" icon="pi pi-refresh" text severity="secondary" size="small" @click="full?.reset()" />
        </div>
        <span class="ml-auto font-mono text-[10px] uppercase tracking-[0.06em] text-faint sm:hidden">
          перетащите схему
        </span>
      </div>
      <div class="min-h-0 flex-1">
        <PanCanvas ref="full" :src="url" :alt="alt" fill />
      </div>
    </div>
  </Dialog>
</template>
