<template>
  <div class="d-flex">
    <aside class="sidebar bg-dark text-white p-3">
      <h5 class="fw-bold mb-4">Fitness App</h5>

      <ul class="nav nav-pills flex-column gap-2">
        <li class="nav-item">
          <RouterLink to="/dashboard" class="nav-link text-white">
            Dashboard
          </RouterLink>
        </li>

        <li class="nav-item">
          <RouterLink to="/add-workout" class="nav-link text-white">
            Add Workout
          </RouterLink>
        </li>

        <li class="nav-item">
          <RouterLink to="/workouts" class="nav-link text-white">
            My Workouts
          </RouterLink>
        </li>

        <li class="nav-item">
        <RouterLink to="/progress" class="nav-link text-white">
          Progress
        </RouterLink>
        </li>

        <li class="nav-item">
          <RouterLink to="/analytics" class="nav-link text-white">
            Analytics
          </RouterLink>
        </li>

        <li class="nav-item mt-auto">
          <button class="btn btn-outline-light w-100" @click="logout">
            Logout
          </button>
        </li>
      </ul>
    </aside>

    <main class="flex-fill">
      <slot />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  localStorage.removeItem('accessToken')
  router.push('/login')
}
</script>

<style scoped>
.sidebar {
  width: 240px;
  min-height: 100vh;
}

.nav-link.active {
  background-color: #fff !important;
  color: #000 !important;
}
</style>
