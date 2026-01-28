<template>
  <div class="container py-4">
    <div class="card shadow-sm mx-auto" style="max-width: 500px;">
      <div class="card-header fw-bold">Add Workout</div>

      <div class="card-body">
        <form @submit.prevent="submitWorkout">
          <div class="mb-3">
            <label class="form-label">Workout Name</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Category</label>
            <input
              v-model="form.category"
              type="text"
              class="form-control"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Duration (minutes)</label>
            <input
              v-model.number="form.duration"
              type="number"
              class="form-control"
              min="1"
              required
            />
          </div>

          <button
            class="btn btn-dark w-100"
            type="submit"
            :disabled="loading"
          >
            {{ loading ? 'Saving...' : 'Save Workout' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router = useRouter()
const loading = ref(false)

const form = reactive({
  name: '',
  category: '',
  duration: null,
})

const submitWorkout = async () => {
  try {
    loading.value = true

    await api.post('/workouts/addWorkout', {
      name: form.name,
      category: form.category,
      duration: form.duration,
    })

    // reset form (optional)
    form.name = ''
    form.category = ''
    form.duration = null

    router.push('/dashboard')
  } catch (error) {
    console.error('Add workout failed:', error.response?.data || error)
    alert('Failed to add workout. Please try again.')
  } finally {
    loading.value = false
  }
}
</script>
