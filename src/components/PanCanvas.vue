<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Panzoom from '@panzoom/panzoom'

const props = defineProps<{ src: string; alt: string; fill?: boolean }>()

const canvas = ref<HTMLDivElement | null>(null)
let pz: ReturnType<typeof Panzoom> | null = null

onMounted(() => {
  if (!canvas.value) return
  pz = Panzoom(canvas.value, {
    canvas: true,
    minScale: 0.35,
    maxScale: 6,
    step: 0.25,
    animate: true,
    duration: 140,
    cursor: 'grab',
  })
})

onBeforeUnmount(() => {
  pz?.destroy()
  pz = null
})

function onWheel(event: WheelEvent) {
  pz?.zoomWithWheel(event, { step: 0.16 })
}

defineExpose({
  zoomIn: () => pz?.zoomIn({ animate: true }),
  zoomOut: () => pz?.zoomOut({ animate: true }),
  reset: () => pz?.reset({ animate: true }),
})
</script>

<template>
  <div class="diagram-viewport" :class="{ 'is-fill': props.fill }" @wheel.prevent="onWheel">
    <div ref="canvas" class="diagram-canvas">
      <img :src="props.src" :alt="props.alt" class="block w-full select-none" draggable="false" />
    </div>
  </div>
</template>
