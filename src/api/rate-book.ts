import { api } from "@/lib/axios";
import { User } from "@/shared/interfaces/user";

interface RateBookResponse {
  id: string;
  rate: number;
  description: string;
  created_at: Date;
  book_id: string;
  user_id: string;
  user: User;
}

interface RateBookBody {
  description: string;
  rate: number;
  book_id: string;
  user_id: string;
}

export async function rateBook({ book_id, description, rate, user_id }: RateBookBody) {
  const { data } = await api.post<RateBookResponse>('/ratings/rate-book', {
    description,
    book_id,
    user_id,
    rate
  });

  return data;
}