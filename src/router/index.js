import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Dashboard from '../views/Dashboard.vue'
import AddWorkout from '../views/AddWorkout.vue'
import Workouts from '../views/Workouts.vue'
import Analytics from '../views/Analytics.vue'
import MainLayout from '../layouts/MainLayout.vue'
import Progress from '../views/Progress.vue'
import Charts from '../views/Charts.vue'

const routes = [
  {
    path: '/login',
    component: Login
  },
  {
    path: '/register',
    component: Register
  },
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'add-workout',
        component: AddWorkout
      },
      {
        path: 'workouts',
        component: Workouts
      },
      {
        path: 'analytics',
        component: Analytics
      },
      {
        path: 'progress',
        component: Progress
      },
      {
        path: 'charts',
        component: Charts
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('accessToken')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
