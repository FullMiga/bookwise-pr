/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
import { HomePage } from "@/templates/home-page";
import { GetServerSideProps } from "next";
import { getServerSession } from "next-auth";
import { useSession } from "next-auth/react";
import { buildNextAuthOptions } from "./api/auth/[...nextauth]";

export default function Home() {
  const session = useSession();
  const user = session.data?.user;

  return <HomePage sessionStatus={session.status} userId={user?.id!} />;
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const session = await getServerSession(
    req,
    res,
    buildNextAuthOptions(req, res)
  );

  return {
    props: {
      session,
    },
  };
};
