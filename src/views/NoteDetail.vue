<template>
  <div class="note-detail">
    <h1>Note Detail</h1>
    <!-- Detail view will be implemented later -->
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, defineEmits } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const noteId = route.params.id;

// vue emits
const emit = defineEmits(["close"]);

function handleEsc(e: KeyboardEvent) {
  if (e.key === "Escape") emit("close");
}

onMounted(() => {
  document.addEventListener("keydown", handleEsc);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleEsc);
});
</script>

<style scoped>
.note-detail {
  padding: 20px;
}
</style>
