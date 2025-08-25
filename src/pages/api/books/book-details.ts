import { prisma } from "@/lib/prisma";
import { getAverageRating } from "@/utils/get-average-rating";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { bookId, userId } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).end()
  }

  const book = await prisma.book.findUnique({
    where: {
      id: bookId as string,
    },
    include: {
      ratings: {
        include: {
          user: true
        },
        orderBy: {
          created_at: 'desc'
        }
      },
      categories: {
        select: {
          category: true,
        }
      }
    },
  })


  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  let hasUserReview = false;

  if (userId) {
    hasUserReview = book.ratings.some((r) => r.user_id === userId);
  }

  const parsedBook = {
    ...book,
    rate: getAverageRating(book.ratings!),
    hasUserReview,
  }

  return res.status(200).json(parsedBook);
} 