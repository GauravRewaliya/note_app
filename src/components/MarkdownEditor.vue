<template>
  <div class="w-full">
    <button @click="toggleMode" class="mode-toggle-btn">
      {{ mode === "ir" ? "IR Mode" : "SV Mode" }}
    </button>
    <div id="vditor" class="vditor"></div>
  </div>
</template>
<!-- https://b3log.org/vditor/demo/vue.html -->
<script setup>
import { onMounted, ref, onBeforeUnmount, defineProps, defineEmits } from "vue";
import { useNoteStore } from "@/stores/notesStore";
import Vditor from "vditor";
import "vditor/dist/index.css";
const notesStore = useNoteStore();

const vditor = ref(null);
const mode = ref("ir"); // default mode

const props = defineProps({
  modelValue: { type: String, default: "" },
});
const emit = defineEmits(["update:modelValue"]);

/** Toggle between IR & SV modes */
const toggleMode = () => {
  mode.value = mode.value === "ir" ? "sv" : "ir";
  mount_vditor();
};

/** Mount the editor (destroy first if exists) */
const mount_vditor = () => {
  if (vditor.value) {
    vditor.value.destroy();
    vditor.value = null;
  }

  vditor.value = new Vditor("vditor", {
    height: 600,
    lang: "en_US",
    mode: mode.value, // 👈 THIS IS THE REAL FIX — apply mode here
    placeholder: "Write in Markdown...",
    toolbarConfig: { pin: true },

    cache: { enable: false },

    preview: {
      hljs: { style: "github" },
      markdown: {
        toc: true,
        autoSpace: true,
        fixTermTypo: true,
      },
      actions: ["desktop"],
    },
    outline: {
      enable: true,
      position: "left",
    },
    hint: {
      parse: false,
      extend: [
        {
          key: "@", // trigger
          hint: (_, cursor, editor) => {
            return notesStore.notes.map((note) => ({
              html: `<div>${note.title}</div>`,
              value: `[${note.title}](/notes/${note.id})`,
            }));
          },
        },
      ],
    },
    after() {
      vditor.value.setValue(props.modelValue);
    },
    input(value) {
      emit("update:modelValue", value);
    },
  });
};

onMounted(() => {
  mount_vditor();
});

onBeforeUnmount(() => {
  vditor.value?.destroy();
});
</script>

<style>
.vditor {
  border-radius: 8px;
}
.mode-toggle-btn {
  padding: 6px 12px;
  border: 1px solid #4a90e2;
  background-color: white;
  color: #4a90e2;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}

.mode-toggle-btn:hover {
  background-color: #4a90e2;
  color: white;
}
</style>
