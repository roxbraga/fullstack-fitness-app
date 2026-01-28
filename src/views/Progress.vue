<template>
  <div class="container-fluid py-4">
    <h4 class="fw-bold mb-4">My Progress</h4>

    <!-- Summary Cards -->
    <div class="row g-3 mb-4">
      <div class="col-md-4">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">Total Workouts</h6>
            <h2 class="fw-bold">{{ summary.totalWorkouts }}</h2>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">Calories Burned</h6>
            <h2 class="fw-bold">{{ summary.totalCalories }}</h2>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">Minutes Spent</h6>
            <h2 class="fw-bold">{{ summary.totalDuration }}</h2>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Progress -->
    <div class="card shadow-sm">
      <div class="card-body">
        <h6 class="fw-bold mb-3">Log Workout</h6>

        <form @submit.prevent="logProgress" class="row g-3">
          <div class="col-md-4">
            <input
              v-model.number="form.workoutId"
              class="form-control"
              placeholder="Workout ID"
              required
            />
          </div>

          <div class="col-md-4">
            <input
              v-model.number="form.duration"
              type="number"
              class="form-control"
              placeholder="Duration (mins)"
              required
            />
          </div>

          <div class="col-md-4">
            <input
              v-model.number="form.caloriesBurned"
              type="number"
              class="form-control"
              placeholder="Calories burned"
              required
            />
          </div>

          <div class="col-12">
            <button class="btn btn-dark">Save Progress</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import api from '../api'
import { notyf } from '../plugins/notyf'

const summary = ref({
  totalWorkouts: 0,
  totalCalories: 0,
  totalDuration: 0
})

const form = reactive({
  workoutId: '',
  duration: null,
  caloriesBurned: null
})

const loadSummary = async () => {
  const res = await api.get('/workouts/progress/summary')
  summary.value = res.data
}

const logProgress = async () => {
  try {
    await api.post('/workouts/progress', form)
    notyf.success('Progress saved')
    form.workoutId = ''
    form.duration = null
    form.caloriesBurned = null
    loadSummary()
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to save progress')
  }
}

onMounted(loadSummary)
</script>
