<template>
  <div class="container-fluid py-4">
    <h4 class="fw-bold mb-4">Analytics</h4>

    <div class="row g-3">
      <div class="col-md-4">
        <div class="card shadow-sm">
          <div class="card-body text-center">
            <h6 class="text-muted">Total Workouts</h6>
            <h2 class="fw-bold">{{ stats.totalWorkouts }}</h2>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm">
          <div class="card-body text-center">
            <h6 class="text-muted">Completed</h6>
            <h2 class="fw-bold">{{ stats.completed }}</h2>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm">
          <div class="card-body text-center">
            <h6 class="text-muted">Active</h6>
            <h2 class="fw-bold">{{ stats.active }}</h2>
          </div>
        </div>
      </div>
    </div>

    <div class="card shadow-sm mt-4">
      <div class="card-body">
        <h6 class="fw-bold mb-3">Workout Completion</h6>
        <div class="progress">
          <div
            class="progress-bar bg-success"
            :style="{ width: completionRate + '%' }"
          >
            {{ completionRate }}%
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api'

const workouts = ref([])

const stats = computed(() => ({
  totalWorkouts: workouts.value.length,
  completed: workouts.value.filter(w => !w.isActive).length,
  active: workouts.value.filter(w => w.isActive).length
}))

const completionRate = computed(() => {
  if (!stats.value.totalWorkouts) return 0
  return Math.round((stats.value.completed / stats.value.totalWorkouts) * 100)
})

const loadWorkouts = async () => {
  const res = await api.get('/workouts/getMyWorkouts')
  workouts.value = res.data.workouts
}

onMounted(loadWorkouts)
</script>
