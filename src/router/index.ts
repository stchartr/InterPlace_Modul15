import { createRouter, createWebHistory } from '@ionic/vue-router'
import Login from '../views/InterPlaceLogin.vue'
import Home from '../views/InterPlaceHome.vue'
import EditUser from '../views/InterPlaceEditUser.vue'
import Tentang from '../views/InterPlaceTentang.vue'
const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/home', component: Home },
  { path: '/editUser', component: EditUser },
  { path: '/tentang', component: Tentang }
]
export default createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes })