import { api } from "@/lib/axios";

export async function getPopularBooks() {
  const response = await api.get('/books/popular');

  return response.data;
}