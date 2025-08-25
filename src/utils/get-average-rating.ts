import { Rating } from "@prisma/client"

export function getAverageRating(ratings: Rating[]) {
  const ratingsSum = ratings.reduce((acc, review) => acc + review.rate, 0)
  return Math.round(ratingsSum / ratings.length)
}