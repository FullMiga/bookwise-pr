import { prisma } from "@/lib/prisma"

function formatUsername(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "")
}

export async function generateUniqueUsername(baseName: string): Promise<string> {
  let username = formatUsername(baseName)
  let exists = await prisma.user.findUnique({
    where: { username }
  })

  let counter = 1
  while (exists) {
    username = `${formatUsername(baseName)}-${counter}`
    exists = await prisma.user.findUnique({
      where: { username }
    })
    counter++
  }

  return username
}