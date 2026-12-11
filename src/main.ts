import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Tooltip from 'primevue/tooltip'
import App from './App.vue'
import { router } from './router'
import { AppPreset } from './theme/preset'
import 'primeicons/primeicons.css'
import './assets/main.css'

const app = createApp(App)

app.use(PrimeVue, {
  ripple: false,
  theme: {
    preset: AppPreset,
    options: {
      darkModeSelector: false,
    },
  },
})
app.directive('tooltip', Tooltip)
app.use(router)
app.mount('#app')
