<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { groups } from '../data/diagrams'

const route = useRoute()
const emit = defineEmits<{ select: [] }>()

function handle(event: MouseEvent, navigate: (e: MouseEvent) => void, path: string) {
  emit('select')

  if (route.path === path) {
    event.preventDefault()
    document.querySelector('.article, .home-sheet')?.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  navigate(event)
}
</script>

<template>
  <nav class="side-nav" aria-label="Все диаграммы">
    <RouterLink v-slot="{ href, navigate, isExactActive }" to="/" custom>
      <a
        :href="href"
        class="side-link side-link-home"
        :class="{ 'is-active': isExactActive }"
        @click="handle($event, navigate, '/')"
      >
        Сводная таблица
      </a>
    </RouterLink>

    <div v-for="group in groups" :key="group.id" class="side-group">
      <p class="side-group-label">
        {{ group.title }}
        <span class="side-group-count">{{ group.pages.length }}</span>
      </p>
      <ul class="side-list">
        <li v-for="page in group.pages" :key="page.slug">
          <RouterLink v-slot="{ href, navigate, isActive }" :to="`/diagram/${page.slug}`" custom>
            <a :href="href" class="side-link" :class="{ 'is-active': isActive }" @click="handle($event, navigate, `/diagram/${page.slug}`)">
              {{ page.title }}
            </a>
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
