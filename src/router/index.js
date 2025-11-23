import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../views/Landing.vue'
import Auth from '../views/Auth.vue'
import UserHome from '../views/user/Home.vue'
import CreateOrder from '../views/user/CreateOrder.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth', component: Auth },
  { path: '/user/home', component: UserHome },
  { path: '/order/create', component: CreateOrder },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
