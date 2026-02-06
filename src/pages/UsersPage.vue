<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { ArrowUpDown } from "lucide-vue-next";
import { useUsersStore } from "@/app/store/users.store";
import type { User, UserFormValues } from "@/types/user";
import UserFormModal from "@/app/components/users/UserFormModal.vue";
import ConfirmDeleteModal from "@/app/components/users/ConfirmDeleteModal.vue";
import AppHeader from "@/app/components/layout/AppHeader.vue";
import AppFooter from "@/app/components/layout/AppFooter.vue";

const store = useUsersStore();

const query = ref("");

type SortKey = "id" | "name" | "username" | "email" | "phone";
type SortDir = "asc" | "desc";

const sortKey = ref<SortKey>("id");
const sortDir = ref<SortDir>("asc");

const isFormOpen = ref(false);
const formMode = ref<"create" | "edit">("create");
const selectedUser = ref<User | null>(null);

const isDeleteOpen = ref(false);
const userToDelete = ref<User | null>(null);

function toggleSort(key: SortKey) {
  if (sortKey.value === key) sortDir.value = sortDir.value === "asc" ? "desc" : "asc";
  else {
    sortKey.value = key;
    sortDir.value = "asc";
  }
}

function clearSearch() {
  query.value = "";
}

function openCreate() {
  formMode.value = "create";
  selectedUser.value = null;
  isFormOpen.value = true;
}

function openEdit(u: User) {
  formMode.value = "edit";
  selectedUser.value = u;
  isFormOpen.value = true;
}

function closeForm() {
  isFormOpen.value = false;
}

function submitForm(values: UserFormValues) {
  if (formMode.value === "create") store.add(values);
  else if (selectedUser.value) store.update(selectedUser.value.id, values);
  isFormOpen.value = false;
}

function openDelete(u: User) {
  userToDelete.value = u;
  isDeleteOpen.value = true;
}

function closeDelete() {
  isDeleteOpen.value = false;
  userToDelete.value = null;
}

function confirmDelete() {
  if (userToDelete.value) store.remove(userToDelete.value.id);
  closeDelete();
}

const filteredAndSorted = computed(() => {
  const q = query.value.trim().toLowerCase();

  const base = !q
    ? store.users
    : store.users.filter((u) => {
        return (
          u.name.toLowerCase().includes(q) ||
          u.username.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
        );
      });

  const key = sortKey.value;
  const dir = sortDir.value;

  return [...base].sort((a, b) => {
    if (key === "id") {
      const cmp = (a.id ?? 0) - (b.id ?? 0);
      return dir === "asc" ? cmp : -cmp;
    }

    const av = String(a[key] ?? "").toLowerCase();
    const bv = String(b[key] ?? "").toLowerCase();
    const cmp = av.localeCompare(bv);
    return dir === "asc" ? cmp : -cmp;
  });
});

const countLabel = computed(() => {
  const total = store.users.length;
  const showing = filteredAndSorted.value.length;
  if (store.loading) return "Cargando…";
  if (!query.value.trim()) return `${total} usuario${total === 1 ? "" : "s"}`;
  return `${showing} de ${total}`;
});

function sortAriaLabel(key: SortKey) {
  const isActive = sortKey.value === key;
  const nextDir: SortDir = isActive ? (sortDir.value === "asc" ? "desc" : "asc") : "asc";
  return `Sort by ${key} (${nextDir})`;
}

function headerBtnClass(key: SortKey) {
  const isActive = sortKey.value === key;
  return [
    "inline-flex items-center gap-2 text-left transition",
    "hover:text-zinc-900 dark:hover:text-zinc-100",
    isActive ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-600 dark:text-zinc-300",
  ].join(" ");
}

function iconClass(key: SortKey) {
  const isActive = sortKey.value === key;
  const isDesc = sortDir.value === "desc";
  return [
    "size-4 transition-transform duration-200",
    isActive ? "opacity-100" : "opacity-50",
    isActive && isDesc ? "rotate-180" : "rotate-0",
  ].join(" ");
}

onMounted(() => {
  store.load();
});
</script>

<template>
  <main class="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
    <section class="mx-auto w-full max-w-6xl px-4 py-10 sm:py-12">
      <AppHeader
        :query="query"
        :count-label="countLabel"
        @update:query="(v) => (query = v)"
        @clear="clearSearch"
        @create="openCreate"
      />

      <div
        class="mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white/70 shadow-sm shadow-zinc-900/5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/30 dark:shadow-none"
      >
        <div v-if="store.loading" class="p-6">
          <div class="space-y-4">
            <div class="h-4 w-56 rounded bg-zinc-200/80 dark:bg-zinc-800/70"></div>
            <div class="h-10 w-full rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/50"></div>
            <div class="h-10 w-full rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/50"></div>
            <div class="h-10 w-full rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/50"></div>
            <div class="h-10 w-full rounded-2xl bg-zinc-200/60 dark:bg-zinc-800/50"></div>
          </div>
        </div>

        <div v-else-if="store.error" class="p-6">
          <div
            class="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200"
          >
            {{ store.error }}
          </div>
        </div>

        <div v-else>
          <div class="hidden overflow-x-auto md:block">
            <table class="min-w-full text-left text-sm">
              <thead class="sticky top-0 bg-white/70 backdrop-blur dark:bg-zinc-950/50">
                <tr class="text-zinc-600 dark:text-zinc-300">
                  <th class="px-6 py-4 font-medium">
                    <button type="button" :class="headerBtnClass('id')" @click="toggleSort('id')" :aria-label="sortAriaLabel('id')">
                      ID <ArrowUpDown :class="iconClass('id')" />
                    </button>
                  </th>

                  <th class="px-6 py-4 font-medium">
                    <button type="button" :class="headerBtnClass('name')" @click="toggleSort('name')" :aria-label="sortAriaLabel('name')">
                      Name <ArrowUpDown :class="iconClass('name')" />
                    </button>
                  </th>

                  <th class="px-6 py-4 font-medium">
                    <button
                      type="button"
                      :class="headerBtnClass('username')"
                      @click="toggleSort('username')"
                      :aria-label="sortAriaLabel('username')"
                    >
                      Username <ArrowUpDown :class="iconClass('username')" />
                    </button>
                  </th>

                  <th class="px-6 py-4 font-medium">
                    <button type="button" :class="headerBtnClass('email')" @click="toggleSort('email')" :aria-label="sortAriaLabel('email')">
                      Email <ArrowUpDown :class="iconClass('email')" />
                    </button>
                  </th>

                  <th class="px-6 py-4 font-medium">
                    <button type="button" :class="headerBtnClass('phone')" @click="toggleSort('phone')" :aria-label="sortAriaLabel('phone')">
                      Phone <ArrowUpDown :class="iconClass('phone')" />
                    </button>
                  </th>

                  <th class="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                <tr
                  v-for="u in filteredAndSorted"
                  :key="u.id"
                  class="border-t border-zinc-100 text-zinc-800 transition hover:bg-zinc-50/70 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900/40"
                >
                  <td class="px-6 py-4 text-zinc-700 dark:text-zinc-300">{{ u.id }}</td>

                  <td class="px-6 py-4">
                    <div class="font-medium">{{ u.name }}</div>
                    <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ u.email }}</div>
                  </td>

                  <td class="px-6 py-4 text-zinc-700 dark:text-zinc-300">{{ u.username }}</td>

                  <td class="px-6 py-4">
                    <a
                      class="text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-zinc-300"
                      :href="`mailto:${u.email}`"
                    >
                      {{ u.email }}
                    </a>
                  </td>

                  <td class="px-6 py-4 text-zinc-700 dark:text-zinc-300">{{ u.phone }}</td>

                  <td class="px-6 py-4 text-right">
                    <div class="inline-flex items-center gap-2">
                      <button class="btn btn-secondary h-9 rounded-xl px-3 text-xs" type="button" @click="openEdit(u)">
                        Edit
                      </button>
                      <button class="btn btn-danger h-9 rounded-xl px-3 text-xs" type="button" @click="openDelete(u)">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>

                <tr v-if="filteredAndSorted.length === 0">
                  <td colspan="6" class="px-6 py-12 text-center">
                    <div class="mx-auto max-w-sm">
                      <div class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Sin resultados</div>
                      <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        Prueba con otro término de búsqueda o limpia el filtro.
                      </div>
                      <div class="mt-5 flex justify-center gap-2">
                        <button class="btn btn-secondary h-10 rounded-2xl" type="button" @click="clearSearch">Clear</button>
                        <button class="btn btn-primary h-10 rounded-2xl" type="button" @click="openCreate">New user</button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="md:hidden">
            <div class="divide-y divide-zinc-100 dark:divide-zinc-800">
              <div v-for="u in filteredAndSorted" :key="u.id" class="p-5">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <div class="truncate text-sm font-semibold">{{ u.name }}</div>
                    <div class="mt-1 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 dark:border-zinc-800 dark:bg-zinc-900/60">
                        ID {{ u.id }}
                      </span>
                      <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 dark:border-zinc-800 dark:bg-zinc-900/60">
                        @{{ u.username }}
                      </span>
                    </div>
                  </div>

                  <div class="flex shrink-0 items-center gap-2">
                    <button class="btn btn-secondary h-9 rounded-xl px-3 text-xs" type="button" @click="openEdit(u)">Edit</button>
                    <button class="btn btn-danger h-9 rounded-xl px-3 text-xs" type="button" @click="openDelete(u)">Delete</button>
                  </div>
                </div>

                <div class="mt-4 space-y-2 text-sm">
                  <a
                    class="block truncate text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-zinc-300"
                    :href="`mailto:${u.email}`"
                  >
                    {{ u.email }}
                  </a>
                  <div class="text-zinc-700 dark:text-zinc-300">{{ u.phone }}</div>
                </div>
              </div>

              <div v-if="filteredAndSorted.length === 0" class="p-8 text-center">
                <div class="text-sm font-medium text-zinc-900 dark:text-zinc-100">Sin resultados</div>
                <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Limpia la búsqueda o intenta con otro término.
                </div>
                <div class="mt-5 flex justify-center gap-2">
                  <button class="btn btn-secondary h-10 rounded-2xl" type="button" @click="clearSearch">Clear</button>
                  <button class="btn btn-primary h-10 rounded-2xl" type="button" @click="openCreate">New user</button>
                </div>
              </div>
            </div>
          </div>

          <AppFooter :showing="filteredAndSorted.length" :total="store.users.length" @refresh="store.load()" />
        </div>
      </div>
    </section>

    <UserFormModal :open="isFormOpen" :mode="formMode" :user="selectedUser" @close="closeForm" @submit="submitForm" />
    <ConfirmDeleteModal :open="isDeleteOpen" :user="userToDelete" @close="closeDelete" @confirm="confirmDelete" />
  </main>
</template>
