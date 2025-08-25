import { Book } from "./book";
import { User } from "./user";

export interface Rating {
  id: string;
  rate: number;
  description: string;
  created_at: Date;

  book_id: string;
  user_id: string;

  book?: Book;
  user?: User;
}
