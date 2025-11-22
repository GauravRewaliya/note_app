<template>
  <div class="note-detail">
    <input
      v-model="data.title"
      type="text"
      placeholder="Title"
      class="title-input"
    />

    <textarea
      v-model="data.content"
      placeholder="Write something..."
      class="content-box"
    ></textarea>

    <button class="save-btn" @click="closeAndSave">Save & Close</button>
  </div>
</template>

<script setup lang="ts">
import {
  onMounted,
  onBeforeUnmount,
  defineEmits,
  defineProps,
  ref,
  watchEffect,
} from "vue";
import type { Note } from "@/types/note";

const emit = defineEmits<{
  (e: "close", payload: { data: any; is_create: boolean }): void;
}>();

const props = defineProps<{
  new_data: Partial<Note> | null;
  update_data: Note | null;
}>();

// This is the editable local copy
const data = ref<Partial<Note>>({});

// ESC handler
function handleEsc(e: KeyboardEvent) {
  if (e.key === "Escape") closeAndSave();
}

// Save on close
function closeAndSave() {
  const is_create = !!props.new_data; // true = new note, false = update
  emit("close", { data: data.value, is_create });
}

onMounted(() => {
  document.addEventListener("keydown", handleEsc);
});

// Keep data synced with whichever prop is active
watchEffect(() => {
  data.value = props.new_data ?? props.update_data ?? {};
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleEsc);
});
</script>

<style scoped>
.note-detail {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.title-input {
  width: 100%;
  padding: 8px;
  font-size: 18px;
  font-weight: bold;
}

.content-box {
  width: 100%;
  height: 200px;
  padding: 8px;
}

.save-btn {
  background: #4caf50;
  color: white;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
