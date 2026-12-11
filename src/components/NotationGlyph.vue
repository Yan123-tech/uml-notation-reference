<script setup lang="ts">
import { computed } from 'vue'
import { glyphs, type Prim } from '../data/glyphs'

const props = defineProps<{ name: string }>()

const prims = computed<Prim[]>(() => glyphs[props.name] ?? [])

const fill = (f?: string) => (f === 'ink' ? '#111827' : f === 'none' ? 'none' : '#FFFFFF')

const marker = (m?: string) => {
  if (!m) return undefined
  const id = {
    inherit: 'uml-inheritance',
    open: 'uml-arrow-open',
    filled: 'uml-arrow-filled',
    comp: 'uml-composition',
    aggr: 'uml-aggregation',
  }[m]
  return id ? `url(#${id})` : undefined
}

const baseline = (p: Extract<Prim, { k: 'text' }>) => p.y + (p.size ?? 10) * 0.36
</script>

<template>
  <svg
    class="notation-glyph block h-auto w-full"
    viewBox="0 0 180 64"
    role="img"
    aria-hidden="true"
    focusable="false"
  >
    <template v-for="(p, i) in prims" :key="i">
      <rect
        v-if="p.k === 'rect'"
        :x="p.x"
        :y="p.y"
        :width="p.w"
        :height="p.h"
        :rx="p.rx"
        :fill="fill(p.fill)"
        stroke="#111827"
        :stroke-width="p.sw ?? 1.5"
        :stroke-dasharray="p.dash ? '5,4' : undefined"
      />
      <line
        v-else-if="p.k === 'line'"
        :x1="p.x1"
        :y1="p.y1"
        :x2="p.x2"
        :y2="p.y2"
        stroke="#111827"
        :stroke-width="p.sw ?? 1.5"
        :stroke-dasharray="p.dash ? '5,4' : undefined"
        :marker-start="marker(p.start)"
        :marker-end="marker(p.end)"
      />
      <path
        v-else-if="p.k === 'path'"
        :d="p.d"
        :fill="fill(p.fill)"
        stroke="#111827"
        :stroke-width="p.sw ?? 1.5"
        :stroke-dasharray="p.dash ? '5,4' : undefined"
        :marker-start="marker(p.start)"
        :marker-end="marker(p.end)"
        stroke-linejoin="miter"
      />
      <ellipse
        v-else-if="p.k === 'ellipse'"
        :cx="p.cx"
        :cy="p.cy"
        :rx="p.rx"
        :ry="p.ry"
        :fill="fill(p.fill)"
        stroke="#111827"
        stroke-width="1.5"
        :stroke-dasharray="p.dash ? '5,4' : undefined"
      />
      <circle
        v-else-if="p.k === 'circle'"
        :cx="p.cx"
        :cy="p.cy"
        :r="p.r"
        :fill="fill(p.fill)"
        stroke="#111827"
        :stroke-width="p.sw ?? 1.5"
      />
      <polygon
        v-else-if="p.k === 'poly'"
        :points="p.points"
        :fill="fill(p.fill)"
        stroke="#111827"
        stroke-width="1.5"
        stroke-linejoin="miter"
        :stroke-dasharray="p.dash ? '5,4' : undefined"
      />
      <text
        v-else-if="p.k === 'text'"
        :x="p.x"
        :y="baseline(p)"
        :font-size="p.size ?? 10"
        :text-anchor="p.anchor ?? 'middle'"
        :font-style="p.italic ? 'italic' : undefined"
        :font-weight="p.weight"
        :fill="p.muted ? '#4B5563' : '#111827'"
        :text-decoration="p.underline ? 'underline' : undefined"
        :class="p.mono ? 'font-mono' : undefined"
      >
        {{ p.s }}
      </text>
    </template>
  </svg>
</template>
