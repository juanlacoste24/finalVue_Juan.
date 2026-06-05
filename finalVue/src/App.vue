<template>
  <div class="app-layout">
    <NavSidebar />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import NavSidebar from './components/NavSidebar.vue'
import { RouterView } from 'vue-router'
</script>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  background: var(--bg);
}
</style>
