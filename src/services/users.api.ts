import type { User } from "@/types/user";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) {
    throw new Error("Error al obtener usuarios");
  }
  return (await res.json()) as User[];
}
