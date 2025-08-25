import { PrismaAdapter } from "@/lib/next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { NextApiRequest, NextApiResponse, NextPageContext } from "next";
import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider, { GithubProfile } from "next-auth/providers/github";
import GoogleProvider, { GoogleProfile } from "next-auth/providers/google";

export function buildNextAuthOptions(req: NextApiRequest | NextPageContext['req'], res: NextApiResponse | NextPageContext['res']): NextAuthOptions {
  return {
    adapter: PrismaAdapter(req, res),
    providers: [
      GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID ?? '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        authorization: {
          params: {
            scope: "https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile",
          },
        },
        profile(profile: GoogleProfile) {
          return {
            id: profile.sub,
            name: profile.name,
            username: profile.name,
            email: profile.email,
            avatar_url: profile.picture,
          }
        },
      }),
      GithubProvider({
        clientId: process.env.GITHUB_ID ?? '',
        clientSecret: process.env.GITHUB_SECRET ?? '',
        profile(profile: GithubProfile) {
          return {
            id: profile.id.toString(),
            name: profile.name!,
            username: profile.name!,
            email: profile.email!,
            avatar_url: profile.avatar_url,
          }
        }
      }),
    ],
    callbacks: {
      async signIn({ user, account }) {
        const userExists = await prisma.user.findUnique({
          where: {
            email: user.email
          }
        })

        if (userExists) {
          const userAccountExists = await prisma.account.findFirst({
            where: {
              provider: account?.provider,
              provider_account_id: account?.providerAccountId,
            }
          })

          if (userAccountExists) {
            return true
          }

          await prisma.account.create({
            data: {
              user_id: userExists.id,
              type: String(account?.type),
              provider: String(account?.provider),
              provider_account_id: String(account?.providerAccountId),
              refresh_token: account?.refresh_token,
              access_token: account?.access_token,
              expires_at: account?.expires_at,
              token_type: account?.token_type,
              scope: account?.scope,
              id_token: account?.id_token,
              session_state: account?.session_state
            },
          })
          return true
        }

        return true
      },
      async session({ session, user }) {
        return {
          ...session,
          user,
        }
      }
    }
  }
}

export default async function auth(req: NextApiRequest, res: NextApiResponse) {
  return await NextAuth(req, res, buildNextAuthOptions(req, res))
}