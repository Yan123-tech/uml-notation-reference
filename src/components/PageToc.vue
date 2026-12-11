<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{ items: { id: string; label: string }[] }>()

const active = ref(props.items[0]?.id ?? '')
let observer: IntersectionObserver | null = null

onMounted(() => {
  const targets = props.items
    .map((i) => document.getElementById(i.id))
    .filter((el): el is HTMLElement => Boolean(el))

  const root = document.querySelector('.article') as HTMLElement | null

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) active.value = visible[0].target.id
    },
    { root, rootMargin: '-16px 0px -70% 0px', threshold: 0 }
  )
  targets.forEach((t) => observer?.observe(t))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav aria-label="Содержание страницы">
    <p class="mb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">На странице</p>
    <ul class="space-y-1.5 border-l border-line">
      <li v-for="item in props.items" :key="item.id">
        <RouterLink
          :to="{ hash: `#${item.id}` }"
          class="-ml-px block border-l py-0.5 pl-3 text-[12.5px] leading-snug transition-colors"
          :class="
            active === item.id
              ? 'border-accent font-medium text-accent'
              : 'border-transparent text-muted hover:border-lineStrong hover:text-ink'
          "
        >
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
