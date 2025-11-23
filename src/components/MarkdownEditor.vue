<template>
  <div class="w-full">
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

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
});
const emit = defineEmits(["update:modelValue"]);

onMounted(() => {
  vditor.value = new Vditor("vditor", {
    height: 600,
    lang: "en_US",
    // mode: "sv", // split-view: editor + preview
    placeholder: "Write in Markdown...",
    toolbarConfig: {
      pin: true,
    },
    cache: {
      enable: false,
    },
    preview: {
      hljs: { style: "github" },
      markdown: {
        toc: true, // Table of contents
        autoSpace: true,
        fixTermTypo: true,
      },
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
});

onBeforeUnmount(() => {
  vditor.value?.destroy();
});
</script>

<style>
/* Optional: better full height */
.vditor {
  border-radius: 8px;
}
</style>
