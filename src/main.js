import { createApp } from 'vue'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/noto-sans-thai/thai-400.css'
import '@fontsource/noto-sans-thai/thai-500.css'
import './style.css'
import App from './App.vue'
import { wedding } from './wedding.js'

document.title = `${wedding.bride} & ${wedding.groom} · การ์ดเชิญงานแต่งงาน`
createApp(App).mount('#app')
