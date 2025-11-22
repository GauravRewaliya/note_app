import { defineStore } from "pinia";
import { ref } from "vue";

export interface Note {
  id: string;
  title: string;
  tags: string[];
  content: string;
}

export const useNotesStore = defineStore("notes", () => {
  const notes = ref<Note[]>([
    {
      id: "1",
      title: "First Note",
      tags: ["work"],
      content: "This is the first note",
    },
    {
      id: "2",
      title: "Second Note",
      tags: ["personal"],
      content: "This is the second note",
    },
  ]);

  return {
    notes,
  };
});
