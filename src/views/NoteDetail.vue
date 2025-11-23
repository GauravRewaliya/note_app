<template>
  <div class="note-detail">
    <input
      v-model="data.title"
      type="text"
      placeholder="Title"
      class="title-input"
    />

    <MarkdownEditor v-model="data.content" />

    <button class="save-btn" @click="closeAndSave">Save & Close</button>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { onMounted, onBeforeUnmount, ref } from "vue";
import { useNoteStore } from "@/stores/notesStore";

import type { Note } from "@/types/note";
import MarkdownEditor from "@/components/MarkdownEditor.vue";

const route = useRoute();
const router = useRouter();
const notesStore = useNoteStore();
const data = ref<Partial<Note>>({});

// ESC handler
function handleEsc(e: KeyboardEvent) {
  if (e.key === "Escape") closeAndSave();
}

// Save on close
function closeAndSave(this: any) {
  if (route.params.id === "new") {
    notesStore.AddNote(data.value);
  } else {
    notesStore.updateNote(data.value.id, data.value);
  }
  router.push("/notes");
}

onMounted(() => {
  document.addEventListener("keydown", handleEsc);

  const id = route.params.id as string;
  if (id === "new") {
    data.value = {
      id: new Date().toISOString(),
      title: "",
      content: "",
      tags: [],
    };
    return;
  }

  // fetch note from store
  const note = notesStore.getNote(id);
  if (!note) {
    // optional: redirect to 404 or notes list
    router.push("/notes");
    return;
  }

  data.value = { ...note };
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
