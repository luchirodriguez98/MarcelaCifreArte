import { createWebHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import PaintingsView from '../views/PaintingsView.vue'
import OrderView from '../views/OrderView.vue'
import RRSSView from '../views/RRSSView.vue'
import ContactView from '../views/ContactView.vue'

const routes = [
  { path: '/', component: HomeView, name: 'Inicio' },
  { path: '/sobremi', component: AboutView, name: 'Sobre Mi' },
  { path: '/obras', component: PaintingsView, name: 'Obras' },
  { path: '/encargos', component: OrderView, name: 'Encargos' },
  // { path: '/rrss', component: RRSSView, name: 'Publicaciones' },
  { path: '/contacto', component: ContactView, name: 'Contacto' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Siempre hacer scroll al top
    return { top: 0 }
  },
})

export default router;