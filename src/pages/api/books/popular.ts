import { prisma } from "@/lib/prisma";
import { getAverageRating } from "@/utils/get-average-rating";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse,) {
  if (req.method !== 'GET') {
    return res.status(405).end()
  }

  const books = await prisma.book.findMany({
    orderBy: {
      ratings: {
        _count: 'desc'
      },
    },
    include: { ratings: true },
    take: 4,
  })

  const parsedBooks = books.map((book) => {
    return {
      id: book.id,
      name: book.name,
      author: book.author,
      cover_url: book.cover_url,
      rate: getAverageRating(book.ratings),
    }
  })

  return res.status(200).json(parsedBooks);
}

