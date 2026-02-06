<script setup lang="ts">
import { computed, reactive, watch } from "vue";
import BaseModal from "@/app/components/ui/BaseModal.vue";
import type { User, UserFormValues } from "@/types/user";

type Props = {
  open: boolean;
  mode: "create" | "edit";
  user?: User | null;
};

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "submit", values: UserFormValues): void;
}>();

const title = computed(() => (props.mode === "create" ? "New user" : "Edit user"));

const form = reactive<UserFormValues>({
  name: "",
  username: "",
  email: "",
  phone: "",
});

const errors = reactive<Record<keyof UserFormValues, string>>({
  name: "",
  username: "",
  email: "",
  phone: "",
});

const touched = reactive<Record<keyof UserFormValues, boolean>>({
  name: false,
  username: false,
  email: false,
  phone: false,
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resetState() {
  form.name = "";
  form.username = "";
  form.email = "";
  form.phone = "";

  errors.name = "";
  errors.username = "";
  errors.email = "";
  errors.phone = "";

  touched.name = false;
  touched.username = false;
  touched.email = false;
  touched.phone = false;
}

function hydrateFromUser(u: User) {
  form.name = u.name ?? "";
  form.username = u.username ?? "";
  form.email = u.email ?? "";
  form.phone = u.phone ?? "";
}

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return;
    resetState();
    if (props.mode === "edit" && props.user) hydrateFromUser(props.user);
  }
);

function validateField(key: keyof UserFormValues) {
  const value = form[key].trim();

  if (key === "name" || key === "username") {
    errors[key] = value.length ? "" : "Required";
    return;
  }

  if (key === "email") {
    if (!value.length) errors.email = "Required";
    else if (!emailRegex.test(value)) errors.email = "Invalid email";
    else errors.email = "";
    return;
  }

  if (key === "phone") {
    errors.phone = value.length ? "" : "Required";
  }
}

function validateAll() {
  (Object.keys(form) as (keyof UserFormValues)[]).forEach((k) => {
    touched[k] = true;
    validateField(k);
  });

  return !errors.name && !errors.username && !errors.email && !errors.phone;
}

function onSubmit() {
  if (!validateAll()) return;

  emit("submit", {
    name: form.name.trim(),
    username: form.username.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
  });
}
</script>

<template>
  <BaseModal :open="open" :title="title" @close="emit('close')">
    <form class="space-y-4" @submit.prevent="onSubmit">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div class="space-y-1.5">
          <label class="text-xs font-medium text-zinc-700 dark:text-zinc-300">Name</label>
          <input
            v-model="form.name"
            class="h-11 w-full rounded-2xl border bg-white/80 px-3 text-sm outline-none shadow-sm shadow-zinc-900/5 transition focus:ring-4 dark:bg-zinc-900/50 dark:shadow-none
                   border-zinc-200 focus:border-zinc-300 focus:ring-zinc-200/60
                   dark:border-zinc-800 dark:focus:border-zinc-700 dark:focus:ring-zinc-800/60"
            type="text"
            @blur="touched.name = true; validateField('name')"
            @input="touched.name && validateField('name')"
            :aria-invalid="!!errors.name"
          />
          <p v-if="touched.name && errors.name" class="text-xs text-red-600 dark:text-red-300">
            {{ errors.name }}
          </p>
        </div>

        <div class="space-y-1.5">
          <label class="text-xs font-medium text-zinc-700 dark:text-zinc-300">Username</label>
          <input
            v-model="form.username"
            class="h-11 w-full rounded-2xl border bg-white/80 px-3 text-sm outline-none shadow-sm shadow-zinc-900/5 transition focus:ring-4 dark:bg-zinc-900/50 dark:shadow-none
                   border-zinc-200 focus:border-zinc-300 focus:ring-zinc-200/60
                   dark:border-zinc-800 dark:focus:border-zinc-700 dark:focus:ring-zinc-800/60"
            type="text"
            @blur="touched.username = true; validateField('username')"
            @input="touched.username && validateField('username')"
            :aria-invalid="!!errors.username"
          />
          <p v-if="touched.username && errors.username" class="text-xs text-red-600 dark:text-red-300">
            {{ errors.username }}
          </p>
        </div>
      </div>

      <div class="space-y-1.5">
        <label class="text-xs font-medium text-zinc-700 dark:text-zinc-300">Email</label>
        <input
          v-model="form.email"
          class="h-11 w-full rounded-2xl border bg-white/80 px-3 text-sm outline-none shadow-sm shadow-zinc-900/5 transition focus:ring-4 dark:bg-zinc-900/50 dark:shadow-none
                 border-zinc-200 focus:border-zinc-300 focus:ring-zinc-200/60
                 dark:border-zinc-800 dark:focus:border-zinc-700 dark:focus:ring-zinc-800/60"
          type="email"
          inputmode="email"
          placeholder="name@company.com"
          @blur="touched.email = true; validateField('email')"
          @input="touched.email && validateField('email')"
          :aria-invalid="!!errors.email"
        />
        <p v-if="touched.email && errors.email" class="text-xs text-red-600 dark:text-red-300">
          {{ errors.email }}
        </p>
      </div>

      <div class="space-y-1.5">
        <label class="text-xs font-medium text-zinc-700 dark:text-zinc-300">Phone</label>
        <input
          v-model="form.phone"
          class="h-11 w-full rounded-2xl border bg-white/80 px-3 text-sm outline-none shadow-sm shadow-zinc-900/5 transition focus:ring-4 dark:bg-zinc-900/50 dark:shadow-none
                 border-zinc-200 focus:border-zinc-300 focus:ring-zinc-200/60
                 dark:border-zinc-800 dark:focus:border-zinc-700 dark:focus:ring-zinc-800/60"
          type="text"
          placeholder="+51 999 999 999"
          @blur="touched.phone = true; validateField('phone')"
          @input="touched.phone && validateField('phone')"
          :aria-invalid="!!errors.phone"
        />
        <p v-if="touched.phone && errors.phone" class="text-xs text-red-600 dark:text-red-300">
          {{ errors.phone }}
        </p>
      </div>

      <div class="mt-6 flex items-center justify-end gap-2">
        <button type="button" class="btn btn-secondary h-11 rounded-2xl" @click="emit('close')">
          Cancel
        </button>
        <button type="submit" class="btn btn-primary h-11 rounded-2xl">
          {{ mode === "create" ? "Create" : "Save changes" }}
        </button>
      </div>
    </form>
  </BaseModal>
</template>
