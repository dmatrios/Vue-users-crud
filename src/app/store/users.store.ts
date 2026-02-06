import { defineStore } from "pinia";
import type { User, UserFormValues } from "@/types/user";
import { fetchUsers } from "@/services/users.api";

function getNextId(users: User[]) {
  const maxId = users.reduce((max, u) => (u.id > max ? u.id : max), 0);
  return maxId + 1;
}

export const useUsersStore = defineStore("users", {
  state: () => ({
    users: [] as User[],
    loading: false,
    error: "" as string,
  }),
  actions: {
    async load() {
      this.loading = true;
      this.error = "";
      try {
        const data = await fetchUsers();
        // Se guarda en estado local (array) 
        this.users = data;
      } catch (e) {
        this.error = e instanceof Error ? e.message : "Error inesperado";
      } finally {
        this.loading = false;
      }
    },

    add(values: UserFormValues) {
      const id = getNextId(this.users);

      const newUser: User = {
        id,
        name: values.name.trim(),
        username: values.username.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        website: "",
        address: {
          street: "",
          suite: "",
          city: "",
          zipcode: "",
          geo: { lat: "0", lng: "0" },
        },
        company: { name: "", catchPhrase: "", bs: "" },
      };

      this.users = [newUser, ...this.users];
    },

    update(id: number, values: UserFormValues) {
      this.users = this.users.map((u) =>
        u.id === id
          ? {
              ...u,
              name: values.name.trim(),
              username: values.username.trim(),
              email: values.email.trim(),
              phone: values.phone.trim(),
            }
          : u
      );
    },

    remove(id: number) {
      this.users = this.users.filter((u) => u.id !== id);
    },
  },
});
