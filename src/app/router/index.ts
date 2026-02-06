import { createRouter, createWebHistory } from "vue-router";
import UsersPage from "@/pages/UsersPage.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: "/", component: UsersPage }],
});
