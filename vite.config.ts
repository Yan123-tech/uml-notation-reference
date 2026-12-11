import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base: './' — все ассеты получают относительные пути, поэтому сборка
// работает и на GitHub Pages в подкаталоге /<repo>/, и локально из file://‑подобных
// окружений предпросмотра.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    // PrimeVue и Vue попадают в один входной чанк: приложение одностраничное,
    // и для статического справочника это дешевле лишних запросов.
    chunkSizeWarningLimit: 700,
  },
})
