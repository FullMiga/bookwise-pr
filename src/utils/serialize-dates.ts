import { Rating } from "@/shared/interfaces/rating";

export function serializeRating(rating: Rating) {
  return {
    ...rating,
    created_at: rating.created_at.toISOString(),
    book: {
      ...rating.book,
      created_at: rating.book?.created_at.toISOString(),
    },
    user: {
      ...rating.user,
      created_at: rating.user?.created_at.toISOString(),
    },
  };
}