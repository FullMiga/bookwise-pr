import { prisma } from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse,) {
  if (req.method !== 'GET') {
    return res.status(405).end()
  }

  const { userId } = req.query;

  const user = await prisma.user.findUnique({
    where: {
      id: userId as string,
    },
    include: {
      ratings: {
        include: {
          book: true,
        },
        orderBy: {
          created_at: 'desc'
        },
        take: 1,
      },
    }
  })

  const pardesUserRating = {
    description: user?.ratings[0].description,
    rate: user?.ratings[0].rate,
    created_at: user?.ratings[0].created_at,
    book: {
      id: user?.ratings[0].book_id,
      cover_url: user?.ratings[0].book.cover_url,
      name: user?.ratings[0].book.name,
      author: user?.ratings[0].book.author
    }
  }

  return res.status(200).json(pardesUserRating);
}