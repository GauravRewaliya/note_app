import { defineStore } from "pinia";
import type { Note } from "@/types/note";

export const useNoteStore = defineStore("notes", {
  // ------------------------------------------------------
  // STATE
  // ------------------------------------------------------
  state: () => ({
    notes: <Note[]>[
      {
        id: "1",
        title: "First Note",
        tags: ["work"],
        content: "This is the first note",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Second Note",
        tags: ["personal"],
        content: "This is the second note",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ],
    search: "",
  }),

  // ------------------------------------------------------
  // GETTERS
  // ------------------------------------------------------
  getters: {
    allNotes: (state) => state.notes,

    getNote: (state) => (id: string) =>
      state.notes.find((n) => n.id === id) || null,

    filteredNotes: (state) => {
      if (!state.search.trim()) return state.notes;

      const q = state.search.toLowerCase();

      return state.notes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    },
  },

  // ------------------------------------------------------
  // ACTIONS (CRUD)
  // ------------------------------------------------------
  actions: {
    setSearch(value: string) {
      this.search = value;
    },

    AddNote(data: Omit<Note, "id" | "created_at" | "updated_at">) {
      const now = new Date().toISOString();
      this.notes.push({
        ...data,
        id: Date.now().toString(),
        created_at: now,
        updated_at: now,
      });
    },

    deleteNote(id: string) {
      this.notes = this.notes.filter((n) => n.id !== id);
    },

    GetNotes() {
      return this.notes;
    },

    GetNote(id: string) {
      return this.notes.find((n) => n.id === id) || null;
    },

    updateNote(id: string, data: Partial<Note>) {
      const note = this.notes.find((n) => n.id === id);
      if (!note) return;

      Object.assign(note, data, {
        updated_at: new Date().toISOString(),
      });
    },

    updateTags(id: string, tags: string[]) {
      const note = this.notes.find((n) => n.id === id);
      if (!note) return;

      note.tags = tags;
      note.updated_at = new Date().toISOString();
    },
  },
  persist: {
    storage: localStorage, // optional
    key: "notes_store", // optional
  },
});
