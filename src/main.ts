import "./index.css";
import { createApp } from "vue";
import { createPinia } from "pinia";
import { router } from "@/app/router";
import App from "./App.vue";
import { applyTheme, getInitialTheme } from "@/app/theme/theme";

applyTheme(getInitialTheme());

createApp(App).use(createPinia()).use(router).mount("#app");
