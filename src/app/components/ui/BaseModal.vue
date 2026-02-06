<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from "vue";

type Props = {
  open: boolean;
  title?: string;
};

const props = defineProps<Props>();
const emit = defineEmits<{
  (e: "close"): void;
}>();

const show = computed(() => props.open);

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") emit("close");
}

function lockScroll(lock: boolean) {
  const body = document.body;
  if (lock) body.style.overflow = "hidden";
  else body.style.overflow = "";
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  lockScroll(false);
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
      @after-enter="lockScroll(true)"
      @after-leave="lockScroll(false)"
    >
      <div v-if="show" class="fixed inset-0 z-[60]">
        <button
          type="button"
          class="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          aria-label="Close modal"
          @click="emit('close')"
        />

        <div class="relative mx-auto flex min-h-dvh w-full max-w-xl items-center px-4 py-10">
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-2 scale-[0.98]"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-2 scale-[0.98]"
          >
            <section
              class="w-full overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-black/10 dark:border-zinc-800 dark:bg-zinc-950"
              role="dialog"
              aria-modal="true"
              :aria-label="title || 'Modal'"
            >
              <header class="flex items-start justify-between gap-4 px-6 py-5">
                <div class="min-w-0">
                  <h2 v-if="title" class="truncate text-base font-semibold">
                    {{ title }}
                  </h2>
                </div>

                <button
                  type="button"
                  class="btn btn-secondary h-9 rounded-xl px-3 text-xs"
                  @click="emit('close')"
                >
                  Close
                </button>
              </header>

              <div class="px-6 pb-6">
                <slot />
              </div>
            </section>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
