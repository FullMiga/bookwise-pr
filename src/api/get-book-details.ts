import { api } from "@/lib/axios";

interface getBookDetailsQuery {
  bookId: string;
  userId?: string;
}

export async function getBookDetails({ bookId, userId }: getBookDetailsQuery) {
  const response = await api.get('/books/book-details', {
    params: {
      bookId: bookId,
      userId: userId,
    }
  });

  return response.data;
}