import { api } from "@/lib/axios";

interface GetBooksQuery {
  category?: string | null;
  query?: string | null;
}

export async function getBooks({ category, query }: GetBooksQuery) {
  const response = await api.get('/books', {
    params: {
      category,
      q: query,
    }
  });

  return response.data;
}