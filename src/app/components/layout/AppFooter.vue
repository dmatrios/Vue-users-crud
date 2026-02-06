<script setup lang="ts">
defineProps<{
  showing: number;
  total: number;
}>();

const emit = defineEmits<{
  (e: "refresh"): void;
}>();
</script>

<template>
  <footer
    class="flex items-center justify-between gap-3 border-t border-zinc-100 px-6 py-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
  >
    <span>
      Mostrando
      <span class="font-medium text-zinc-700 dark:text-zinc-200">{{ showing }}</span>
      de
      <span class="font-medium text-zinc-700 dark:text-zinc-200">{{ total }}</span>
    </span>

    <button class="btn btn-secondary h-9 rounded-xl px-3 text-xs" type="button" @click="emit('refresh')">
      Refresh
    </button>
  </footer>
</template>
