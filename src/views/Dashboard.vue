<template>
  <div class="container-fluid py-4">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h4 class="fw-bold">Dashboard</h4>
      <button class="btn btn-dark">Start Workout</button>
    </div>

    <!-- Stats -->
    <div class="row g-3 mb-4">
      <div class="col-md-3" v-for="stat in stats" :key="stat.label">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">{{ stat.label }}</h6>
            <h3 class="fw-bold">{{ stat.value }}</h3>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="row g-3">
      <!-- My Workouts -->
      <div class="col-lg-7">
        <div class="card shadow-sm h-100">
          <div class="card-header fw-bold">My Workouts</div>
          <ul class="list-group list-group-flush">
            <li
              v-for="workout in workouts"
              :key="workout._id"
              class="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <div class="fw-semibold">{{ workout.name }}</div>
                <small class="text-muted">
                  {{ workout.category }} • {{ workout.duration }} mins
                </small>
              </div>
              <button
                class="btn btn-sm btn-outline-success"
                :disabled="!workout.isActive"
                @click="completeWorkout(workout._id)"
              >
                {{ workout.isActive ? 'Complete' : 'Completed' }}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- Weekly Chart -->
      <div class="col-lg-5">
        <div class="card shadow-sm h-100">
          <div class="card-header fw-bold">Weekly Calories Burned</div>
          <div class="card-body">
            <canvas ref="chartEl"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import Chart from 'chart.js/auto'

const workouts = ref([])
const chartEl = ref(null)
let chartInstance = null

const stats = ref([
  { label: 'Workouts', value: 0 },
  { label: 'Calories', value: 0 },
  { label: 'Minutes', value: 0 },
  { label: 'Streak', value: '—' }
])

const loadWorkouts = async () => {
  const res = await api.get('/workouts/getMyWorkouts')
  workouts.value = res.data.workouts
}

const completeWorkout = async (id) => {
  await api.patch(`/workouts/completeWorkoutStatus/${id}`)
  loadWorkouts()
  loadSummary()
}

const loadSummary = async () => {
  const res = await api.get('/workouts/progress/summary')
  stats.value[0].value = res.data.totalWorkouts
  stats.value[1].value = res.data.totalCalories
  stats.value[2].value = res.data.totalDuration
}

const loadChart = async () => {
  const res = await api.get('/workouts/progress/weekly')

  if (chartInstance) {
    chartInstance.destroy()
  }

  chartInstance = new Chart(chartEl.value, {
    type: 'line',
    data: {
      labels: res.data.labels,
      datasets: [
        {
          label: 'Calories Burned',
          data: res.data.calories,
          tension: 0.4
        }
      ]
    }
  })
}

onMounted(() => {
  loadWorkouts()
  loadSummary()
  loadChart()
})
</script>
