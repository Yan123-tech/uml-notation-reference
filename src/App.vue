<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import Tag from 'primevue/tag'
import SideNav from './components/SideNav.vue'
import UmlSvgDefs from './components/UmlSvgDefs.vue'
import { site } from './data/site'

const route = useRoute()
const menu = ref(false)
const showTop = ref(false)

let tile: HTMLElement | null = null
const onTileScroll = () => {
  showTop.value = (tile?.scrollTop ?? 0) > 600
}

function bindTile() {
  tile?.removeEventListener('scroll', onTileScroll)
  tile = document.querySelector('.article, .home-sheet')
  tile?.addEventListener('scroll', onTileScroll, { passive: true })
  onTileScroll()
}

function scrollToTop() {
  tile?.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(bindTile)
onBeforeUnmount(() => tile?.removeEventListener('scroll', onTileScroll))

watch(
  () => route.fullPath,
  async () => {
    menu.value = false
    await nextTick()
    bindTile()
  }
)
</script>

<template>
  <UmlSvgDefs />

  <header class="site-header">
    <div class="header-inner">
      <div class="lg:hidden">
        <Button
          icon="pi pi-bars"
          text
          severity="secondary"
          rounded
          size="small"
          class="menu-trigger"
          aria-label="Открыть меню диаграмм"
          @click="menu = true"
        />
      </div>

      <RouterLink to="/" class="brand">
        <span class="brand-mark">UML</span>
        <span class="brand-title">{{ site.subtitle }}</span>
      </RouterLink>

      <div class="ml-auto flex items-center gap-2">
        <div class="hidden sm:block"><Tag value="UML 2.5" severity="secondary" class="edition-tag" /></div>
      </div>
    </div>
  </header>

  <div class="shell">
    <aside class="sidebar hidden lg:block">
      <div class="sidebar-inner">
        <SideNav />
      </div>
    </aside>
    <main class="main-column min-w-0">
      <RouterView />
    </main>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <span>Справочник по нотации UML 2.5</span>
      <span class="footer-dot" aria-hidden="true" />
      <span>{{ site.source }}</span>
    </div>
  </footer>

  <Drawer v-model:visible="menu" position="left" header="Диаграммы" class="nav-drawer" :style="{ width: '304px' }">
    <SideNav @select="menu = false" />
  </Drawer>

  <Button
    v-show="showTop"
    class="scroll-top"
    icon="pi pi-arrow-up"
    rounded
    severity="secondary"
    aria-label="Наверх"
    @click="scrollToTop"
  />
</template>
