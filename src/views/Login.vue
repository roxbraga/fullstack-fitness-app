<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-sm" style="max-width: 400px; width: 100%;">
      <div class="card-body">
        <h4 class="fw-bold mb-4 text-center">Login</h4>

        <form @submit.prevent="login">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="form-control"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input
              v-model="form.password"
              type="password"
              class="form-control"
              required
            />
          </div>

          <button class="btn btn-dark w-100 mb-3" type="submit">
            Login
          </button>
        </form>

        <!-- Signup note -->
        <p class="text-center mb-0">
          Don’t have an account?
          <RouterLink to="/register" class="fw-semibold">
            Sign up here
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router = useRouter()

const form = reactive({
  email: '',
  password: ''
})

const login = async () => {
  const res = await api.post('/users/login', form)
  localStorage.setItem('accessToken', res.data.access)
  router.push('/dashboard')
}
</script>
