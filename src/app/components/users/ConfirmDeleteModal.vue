<script setup lang="ts">
import BaseModal from "@/app/components/ui/BaseModal.vue";
import type { User } from "@/types/user";

type Props = {
  open: boolean;
  user?: User | null;
};

defineProps<Props>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "confirm"): void;
}>();
</script>

<template>
  <BaseModal :open="open" title="Delete user" @close="emit('close')">
    <div class="space-y-3">
      <p class="text-sm text-zinc-700 dark:text-zinc-300">
        This action can’t be undone. The user will be removed from your local list.
      </p>

      <div v-if="user" class="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900/40">
        <div class="font-medium">{{ user.name }}</div>
        <div class="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          {{ user.email }} · {{ user.phone }}
        </div>
      </div>

      <div class="mt-6 flex items-center justify-end gap-2">
        <button class="btn btn-secondary h-11 rounded-2xl" type="button" @click="emit('close')">
          Cancel
        </button>
        <button class="btn btn-danger h-11 rounded-2xl" type="button" @click="emit('confirm')">
          Delete
        </button>
      </div>
    </div>
  </BaseModal>
</template>
