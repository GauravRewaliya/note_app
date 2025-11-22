<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h2>Notes</h2>
    </div>
    <nav class="sidebar-nav">
      <!-- Sidebar content will go here -->
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { useNotesStore } from "@/stores/notesStore";

const notesStore = useNotesStore();
</script>

<style scoped>
.sidebar {
  width: 250px;
  background-color: #f5f5f5;
  border-right: 1px solid #ddd;
  padding: 20px;
  height: 100vh;
  overflow-y: auto;
}

.sidebar-header {
  margin-bottom: 20px;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 20px;
}

.sidebar-nav {
  /* Navigation items will be styled here */
}
</style>
