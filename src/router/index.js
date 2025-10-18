import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MujerView from '../views/MujerView.vue'
import HombreView from '../views/HombreView.vue'
import InfantilView from '../views/InfantilView.vue'
import AyudaView from '../views/AyudaView.vue'

import CheckoutView from '../views/CheckoutView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/mujer', component: MujerView },
  { path: '/hombre', component: HombreView },
  { path: '/infantil', component: InfantilView },
  { path: '/ayuda', component: AyudaView },
  { path: '/checkout', name: 'checkout', component: CheckoutView },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
