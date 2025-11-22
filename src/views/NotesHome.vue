<template>
  <div class="notes-home">
    <SideBar />
    <MainPanel />
  </div>
</template>

<script setup lang="ts">
import SideBar from "@/components/SideBar.vue";
import MainPanel from "@/components/MainPanel.vue";
</script>

<style scoped>
.notes-home {
  display: flex;
  height: 100vh;
}
</style>
