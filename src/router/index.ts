import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import NotesHome from "../views/NotesHome.vue";
import NoteDetail from "../views/NoteDetail.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/notes",
  },
  {
    path: "/notes",
    name: "notes",
    component: NotesHome,
  },
  {
    path: "/notes/:id",
    name: "note-detail",
    component: NoteDetail,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
