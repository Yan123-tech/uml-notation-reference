<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ text: string }>()

type Part = { code: boolean; text: string }

const parts = computed<Part[]>(() =>
  props.text
    .split(/(`[^`]+`)/g)
    .filter(Boolean)
    .map((chunk) =>
      chunk.startsWith('`') && chunk.endsWith('`')
        ? { code: true, text: chunk.slice(1, -1) }
        : { code: false, text: chunk }
    )
)
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <code
      v-if="part.code"
      class="whitespace-nowrap rounded-[3px] bg-[#F1F5F9] px-1 py-0.5 font-mono text-[0.88em] text-ink"
    >{{ part.text }}</code>
    <template v-else>{{ part.text }}</template>
  </template>
</template>
