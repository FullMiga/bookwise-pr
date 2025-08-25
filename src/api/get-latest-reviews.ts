import { api } from "@/lib/axios";

export async function getLatestReviews() {
  const response = await api.get('/ratings/latest');

  return response.data;
}