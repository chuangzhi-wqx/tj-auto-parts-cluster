import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.scss'

/* 登录态需要跨页保留，所以 pinia 必须在挂载前装好。
   顺序：pinia → router。router 的守卫里会读 auth store，
   反过来会拿不到 store 实例。 */
createApp(App).use(createPinia()).use(router).mount('#app')
