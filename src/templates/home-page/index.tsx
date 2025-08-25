import { PageTitle } from "@/components/page-title";
import { ChartLineUpIcon } from "@phosphor-icons/react";
import Head from "next/head";
import { LatestReviews } from "./sections/latest-reviews";
import { PopularBooks } from "./sections/popular-books";

interface HomePageProps {
  sessionStatus: string;
  userId: string;
}

export function HomePage({ sessionStatus, userId }: HomePageProps) {
  return (
    <>
      <Head>
        <title>BookWise | Início</title>
      </Head>
      <PageTitle>
        <ChartLineUpIcon size={32} className="text-green-100" />
        Início
      </PageTitle>
      <div className="flex gap-16 mt-10">
        <LatestReviews
          isUserSigned={sessionStatus === "authenticated"}
          userId={userId}
        />
        <PopularBooks />
      </div>
    </>
  );
}
