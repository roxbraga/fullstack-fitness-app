<template>
  <div class="container-fluid py-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h4 class="fw-bold">My Workouts</h4>
    </div>

    <div class="row g-3">
      <div
        class="col-md-4"
        v-for="workout in workouts"
        :key="workout._id"
      >
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <h5 class="fw-semibold">{{ workout.name }}</h5>
            <p class="text-muted mb-1">{{ workout.category }}</p>
            <p class="mb-1">Duration: {{ workout.duration }} mins</p>
            <p class="mb-3">Price: ₱{{ workout.price }}</p>

            <div class="d-flex gap-2">
              <button
                class="btn btn-sm btn-outline-success"
                @click="completeWorkout(workout._id)"
                :disabled="!workout.isActive"
              >
                {{ workout.isActive ? 'Complete' : 'Completed' }}
              </button>

              <button
                class="btn btn-sm btn-outline-danger"
                @click="deleteWorkout(workout._id)"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'

const workouts = ref([])

const loadWorkouts = async () => {
  const res = await api.get('/workouts/getMyWorkouts')
  workouts.value = res.data.workouts
}

const completeWorkout = async (id) => {
  await api.patch(`/workouts/completeWorkoutStatus/${id}`)
  loadWorkouts()
}

const deleteWorkout = async (id) => {
  await api.delete(`/workouts/deleteWorkout/${id}`)
  loadWorkouts()
}

onMounted(loadWorkouts)
</script>
