<script setup lang="ts">
import Card from 'primevue/card'
import RichText from './RichText.vue'
import NotationGlyph from './NotationGlyph.vue'
import type { NotationItem } from '../data/types'

defineProps<{ item: NotationItem }>()
</script>

<template>
  <Card class="notation-card">
    <template #header>
      <div class="glyph-frame">
        <NotationGlyph :name="item.glyph" />
      </div>
    </template>
    <template #content>
      <h4 class="card-title">{{ item.title }}</h4>
      <p class="card-meaning"><RichText :text="item.meaning" /></p>
      <p class="card-when">
        <span class="card-when-label">когда</span>
        <RichText :text="item.when" />
      </p>
    </template>
  </Card>
</template>
