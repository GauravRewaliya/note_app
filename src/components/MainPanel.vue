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
        @click="handleOpenNote(note.id)"
      >
        <h3>{{ note.title }}</h3>
        <p>{{ note.content }}</p>
        <div class="tags">
          <span v-for="tag in note.tags" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
      </div>
    </div>

    <!-- Create Button at bottom right -->
    <button class="create-button" @click="createNote()">+</button>
    <DialogModalBox
      v-model:visible="show_modelpopup"
      :fullscreen="true"
      title="View Note"
    >
      <NoteDetail
        @close="close"
        :new_data="new_data"
        :update_data="existing_data"
      />
    </DialogModalBox>
  </div>
</template>

<script setup lang="ts">
// https://terryz.github.io/docs-vue3/dialog/drawer.html
import { ref } from "vue";
import NoteDetail from "@/views/NoteDetail.vue";
import { DialogModalBox } from "v-dialogs";
import { storeToRefs } from "pinia";
import { useNoteStore } from "@/stores/notesStore";
import { Note } from "@/types/note";

const new_data = ref<null | any>(null);
const existing_data = ref<null | any>(null);
const notesStore = useNoteStore();

const { filteredNotes } = storeToRefs(notesStore);
const { getNote, AddNote, updateNote, setSearch } = notesStore;

const show_modelpopup = ref(false);

const searchNote = (e: Event) => {
  const target = e.target as HTMLInputElement;
  setSearch(target.value);
};
const close = (payload: any) => {
  show_modelpopup.value = false;
  /* eslint-disable */
  const data = payload.data
  const is_create = payload.is_create
  if (is_create == true) {
    AddNote(data);
  } else {
    updateNote(data.id, data);
  }
  new_data.value = null;
  existing_data.value = null;
};

const handleOpenNote = (note_id: string) => {
  show_modelpopup.value = true;
  existing_data.value = getNote(note_id);
  console.log(note_id);
};

const createNote = () => {
  show_modelpopup.value = true;
  new_data.value = {
    id: new Date().toISOString(),
    title: "Untitlewwwwwwd",
    content: "...",
    tags: [],
  };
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
</style>
