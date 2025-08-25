import { Category } from "./category";
import { Rating } from "./rating";

export interface Book {
  id: string;
  name: string;
  author: string;
  summary: string;
  cover_url: string;
  total_pages: number
  created_at: Date;

  categories?: Category[];
  ratings?: Rating[];

  // Properties from API response
  rate?: number;
  hasUserReview?: boolean;
}