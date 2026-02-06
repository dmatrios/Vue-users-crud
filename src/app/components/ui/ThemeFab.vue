<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { Moon, Sun } from "lucide-vue-next";
import { applyTheme, getInitialTheme, type Theme } from "@/app/theme/theme";

const theme = ref<Theme>("dark");

onMounted(() => {
  theme.value = getInitialTheme();
  applyTheme(theme.value);
});

const isDark = computed(() => theme.value === "dark");

function toggle() {
  theme.value = isDark.value ? "light" : "dark";
  applyTheme(theme.value);
}
</script>

<template>
  <button
    type="button"
    class="theme-switch"
    @click="toggle"
    :aria-pressed="isDark"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    title="Toggle theme"
  >
    <span class="theme-switch-track" aria-hidden="true">
      <span class="theme-switch-thumb" :class="{ 'is-dark': isDark }">
        <Moon v-if="isDark" class="size-4" />
        <Sun v-else class="size-4" />
      </span>
    </span>
  </button>
</template>
