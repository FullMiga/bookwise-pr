import { prisma } from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse,) {
  if (req.method !== 'POST') {
    return res.status(405).end()
  }

  const { rate, description, book_id, user_id, } = req.body;

  const bookReview = await prisma.rating.create({
    data: {
      description,
      rate,
      user_id,
      book_id,
    },
    include: { user: true }
  })

  return res.status(200).json(bookReview);
}