import { createRouter, createWebHashHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    {
      path: '/diagram/:slug',
      name: 'diagram',
      component: () => import('./views/DiagramView.vue'),
      props: true,
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, saved) {
    return new Promise((resolve) => {
      requestAnimationFrame(() => {
        const tile = document.querySelector('.article, .home-sheet') as HTMLElement | null
        if (!tile) return resolve(false)

        if (to.hash) {
          const el = document.querySelector(to.hash)
          if (el) {
            const top =
              el.getBoundingClientRect().top -
              tile.getBoundingClientRect().top +
              tile.scrollTop -
              16
            tile.scrollTo({ top, behavior: 'smooth' })
            return resolve(false)
          }
        }

        tile.scrollTo({ top: saved?.top ?? 0 })
        resolve(false)
      })
    })
  },
})
