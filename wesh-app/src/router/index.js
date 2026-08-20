import FavoritesPage from '@/views/FavoritesPage.vue'
import HomePage from '@/views/HomePage.vue'
import LoginPage from '@/views/LoginPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import ShoppingCartPage from '@/views/ShoppingCartPage.vue'
import UserSettingPage from '@/views/UserSettingPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'home',
      path: '/',
      component: HomePage,
    },
    {
      name: 'login',
      path: '/login',
      component: LoginPage,
    },
    {
      name: 'register',
      path: '/register',
      component: RegisterPage,
    },
    {
      name: 'favorites',
      path: '/favorites',
      component: FavoritesPage,
      meta: { requiresAuth: true },
    },
    {
      name: 'user-settings',
      path: '/user-settings',
      component: UserSettingPage,
      meta: { requiresAuth: true },
    },
    {
      name: 'shopping-cart',
      path: '/shopping-cart',
      component: ShoppingCartPage,
      meta: { requiresAuth: true },
    },
  ],
})
// avant de rediriger sur un lien, to = où on va, from = d'où on vient, next = ce qu'on fait
router.beforeEach((to) => {
  // 1. Vérifier si l'utilisateur est connecté
  // (Ex: présence d'un token dans le localStorage ou état dans un store Pinia)
  const isAuthenticated = localStorage.getItem('token') !== null

  // 2. Vérifier si la page de destination (to) nécessite une connexion
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Si oui et non connecté -> on redirige vers le login
    //Si non on se connecte
    return '/login'
  }
})
export default router
