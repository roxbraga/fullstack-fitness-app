<template>
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-sm" style="max-width: 420px; width: 100%;">
      <div class="card-body">
        <h4 class="fw-bold mb-4 text-center">Register</h4>

        <form @submit.prevent="register">
          <div class="mb-3">
            <label class="form-label">First Name</label>
            <input v-model="form.firstName" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Last Name</label>
            <input v-model="form.lastName" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input v-model="form.email" type="email" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Mobile No</label>
            <input v-model="form.mobileNo" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input v-model="form.password" type="password" class="form-control" required />
          </div>

          <button class="btn btn-dark w-100 mb-3" type="submit">
            Create Account
          </button>
        </form>

        <p class="text-center mb-0">
          Already have an account?
          <RouterLink to="/login" class="fw-semibold">
            Login here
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
import { notyf } from '../plugins/notyf'

const router = useRouter()

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  mobileNo: ''
})

const register = async () => {
  try {
    await api.post('/users/register', form)
    notyf.success('Registration successful')
    router.push('/login')
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Registration failed')
  }
}
</script>
