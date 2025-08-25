import { api } from "@/lib/axios";

interface GetLatestUserReviewQuery {
  userId: string;
}

export async function getLatestUserReview({ userId }: GetLatestUserReviewQuery) {
  const response = await api.get('/ratings/latest-user-review', {
    params: {
      userId
    }
  });

  return response.data;
}