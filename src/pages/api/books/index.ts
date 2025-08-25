import { prisma } from "@/lib/prisma";
import { getAverageRating } from "@/utils/get-average-rating";
import { Prisma } from "@prisma/client";
import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { buildNextAuthOptions } from "../auth/[...nextauth]";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, buildNextAuthOptions(req, res));

  const { q, category } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).end()
  }

  const search = q ? String(q).trim() : '';
  const categoryFilter = category ? String(category).trim() : '';

  const where: Prisma.BookWhereInput = {}

  if (search) {
    where.OR = [
      {
        name: {
          contains: search,
        }
      },
      {
        author: {
          contains: search,
        }
      }
    ]
  }

  if (categoryFilter) {
    where.categories = {
      some: {
        category: {
          name: categoryFilter,
        }
      }
    }
  }

  const books = await prisma.book.findMany({
    where,
    include: { ratings: true },
  })

  if (session) {
    const userId = session.user.id;

    const parsedBooks = books.map((book) => {
      return {
        id: book.id,
        name: book.name,
        author: book.author,
        cover_url: book.cover_url,
        ratings: book.ratings,
        rate: getAverageRating(book.ratings),
        hasUserReview: book.ratings.some((r) => r.user_id === userId),
      }
    })

    return res.status(200).json(parsedBooks);
  }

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