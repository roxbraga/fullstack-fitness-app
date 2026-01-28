<template>
  <div class="container-fluid py-4">
    <h4 class="fw-bold mb-4">Weekly Progress</h4>

    <div class="card shadow-sm">
      <div class="card-body">
        <canvas ref="chartEl"></canvas>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import Chart from 'chart.js/auto'

const chartEl = ref(null)

const loadChart = async () => {
  const res = await api.get('/workouts/progress/weekly')
  const { labels, calories } = res.data

  new Chart(chartEl.value, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Calories Burned',
          data: calories,
          tension: 0.4
        }
      ]
    }
  })
}

onMounted(loadChart)
</script>
