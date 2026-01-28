<template>
  <div class="d-flex">
    <Sidebar />
    <main class="flex-fill bg-light min-vh-100">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
</script>
