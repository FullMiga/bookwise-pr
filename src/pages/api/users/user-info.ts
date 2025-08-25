import { prisma } from "@/lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { username } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).end()
  }

  const user = await prisma.user.findFirst({
    where: {
      name: String(username),
    }
  })

  const parsedUser = {
    name: user?.name,
    avatar_url: user?.avatar_url,
    created_at: user?.created_at,
  }

  return res.status(200).json(parsedUser);
} 