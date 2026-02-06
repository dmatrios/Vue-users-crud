<script setup lang="ts">
defineProps<{
  query: string;
  countLabel: string;
}>();

const emit = defineEmits<{
  (e: "update:query", value: string): void;
  (e: "clear"): void;
  (e: "create"): void;
}>();
</script>

<template>
  <header class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
    <div class="space-y-2">
      <div class="flex flex-wrap items-center gap-3">
        <h1 class="text-2xl font-semibold tracking-tight sm:text-3xl">Users</h1>
        <span
          class="inline-flex items-center rounded-full border border-zinc-200 bg-white/70 px-2.5 py-1 text-xs font-medium text-zinc-700 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300"
        >
          {{ countLabel }}
        </span>
      </div>

      <p class="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
        CRUD local sobre data de JSONPlaceholder. Ordena por columnas y filtra por
        name/username/email.
      </p>
    </div>

    <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
      <div class="relative w-full sm:w-[340px]">
        <input
          :value="query"
          @input="emit('update:query', ($event.target as HTMLInputElement).value)"
          class="h-11 w-full rounded-2xl border border-zinc-200 bg-white/80 px-11 pr-10 text-sm outline-none placeholder:text-zinc-400 shadow-sm shadow-zinc-900/5 transition focus:border-zinc-300 focus:ring-4 focus:ring-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-none dark:placeholder:text-zinc-500 dark:focus:border-zinc-700 dark:focus:ring-zinc-800/60"
          placeholder="Buscar por name, username o email…"
          type="text"
          inputmode="search"
        />

        <span
          class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
          aria-hidden="true"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M21 21l-4.3-4.3"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </span>

        <button
          v-if="query.trim().length"
          type="button"
          class="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 active:scale-[0.98] dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100"
          @click="emit('clear')"
          aria-label="Limpiar búsqueda"
          title="Limpiar"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6 6 18M6 6l12 12"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <button class="btn btn-primary h-11 rounded-2xl" type="button" @click="emit('create')">
        New user
      </button>
    </div>
  </header>
</template>
