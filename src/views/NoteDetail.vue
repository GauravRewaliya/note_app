<template>
  <div class="note-detail">
    <h1>Note Detail</h1>
    <!-- Detail view will be implemented later -->
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
const noteId = route.params.id;
</script>

<style scoped>
.note-detail {
  padding: 20px;
}
</style>
