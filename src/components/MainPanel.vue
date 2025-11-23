<template>
  <div class="main-panel">
    <!-- Search Bar -->
    <div class="search-bar">
      <input
        type="text"
        placeholder="Search notes..."
        class="search-input"
        @input="searchNote"
      />
    </div>

    <!-- Notes List -->
    <div class="notes-list">
      <div
        v-for="note in filteredNotes"
        :key="note.id"
        class="note-item"
        @click="$router.push(`/notes/${note.id}`)"
      >
        <div class="left_auto">
          <h3>{{ note.title }}</h3>
          <p>{{ note.content }}</p>
          <div class="tags">
            <span v-for="tag in note.tags" :key="tag" class="tag">
              {{ tag }}
            </span>
          </div>
        </div>
        <div class="right">
          <span class="material-symbols-outlined" @click="deleteNote(note.id)"
            >delete</span
          >
          <span class="material-symbols-outlined">keep</span>
        </div>
      </div>
    </div>

    <!-- Create Button at bottom right -->
    <button class="create-button" @click="$router.push('/notes/new')">+</button>
  </div>
</template>

<script setup lang="ts">
// https://terryz.github.io/docs-vue3/dialog/drawer.html
import { storeToRefs } from "pinia";
import { useNoteStore } from "@/stores/notesStore";
const notesStore = useNoteStore();

const { filteredNotes } = storeToRefs(notesStore);
const { setSearch, deleteNote } = notesStore;

const searchNote = (e: Event) => {
  const target = e.target as HTMLInputElement;
  setSearch(target.value);
};
</script>

<style scoped>
.main-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: relative;
}

.search-bar {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.notes-list {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 20px;
}

.note-item {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.note-item:hover {
  background-color: #f9f9f9;
}

.note-item h3 {
  margin: 0 0 8px 0;
  font-size: 16px;
}

.note-item p {
  margin: 0 0 8px 0;
  color: #666;
  font-size: 14px;
}

.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag {
  display: inline-block;
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 4px 8px;
  border-radius: 3px;
  font-size: 12px;
}

.create-button {
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #1976d2;
  color: white;
  border: none;
  font-size: 28px;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: background-color 0.2s;
}

.create-button:hover {
  background-color: #1565c0;
}
.note-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.left_auto {
  flex: 1; /* TAKE FULL REMAINING SPACE */
  min-width: 0; /* allow text to shrink inside */
}

.right {
  display: flex;
  gap: 10px;
  flex-shrink: 0; /* DON’T SHRINK */
  align-items: center;
}
</style>
