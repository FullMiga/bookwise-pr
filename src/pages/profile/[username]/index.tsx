import { PageTitle } from "@/components/page-title";
import { prisma } from "@/lib/prisma";
import { Rating } from "@/shared/interfaces/rating";
import { BookRatings } from "@/templates/profile-page/sections/book-ratings";
import {
  UserInfo,
  UserStats,
} from "@/templates/profile-page/sections/user-stats";
import { UserIcon } from "@phosphor-icons/react";
import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";

interface ProfilePageProps {
  userStats: UserInfo;
  userReviews: Rating[];
}

export default function ProfilePage({
  userStats,
  userReviews,
}: ProfilePageProps) {
  return (
    <>
      <Head>
        <title>BookWise | {userStats.name}</title>
      </Head>
      <PageTitle>
        <UserIcon size={32} className="text-green-100" />
        Perfil
      </PageTitle>
      <div className="max-w-[996px] w-full flex gap-16 mt-10">
        <BookRatings ratings={userReviews} />
        <UserStats data={userStats} />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const username = String(params?.username);

  const user = await prisma.user.findUnique({
    where: {
      username,
    },
    include: {
      ratings: {
        include: {
          book: {
            include: {
              categories: {
                select: {
                  category: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
        },
        orderBy: {
          created_at: "desc",
        },
      },
    },
  });

  if (!user) {
    return {
      notFound: true,
    };
  }

  const pages_read = user.ratings.reduce((acc, rating) => {
    return acc + rating.book.total_pages;
  }, 0);

  const books_reviewed = user.ratings.length;

  const authors = new Set(user.ratings.map((rating) => rating.book.author));
  const authors_read = authors.size;

  const categoryCount: Record<string, number> = {};
  user.ratings.forEach((rating) => {
    rating.book.categories.forEach((c) => {
      const catName = c.category.name;
      categoryCount[catName] = (categoryCount[catName] ?? 0) + 1;
    });
  });

  const most_read_category =
    Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  const userStats = {
    name: user.name,
    avatar_url: user.avatar_url!,
    created_at: user.created_at.toISOString(),
    pages_read,
    books_reviewed,
    authors_read,
    most_read_category,
  };

  const userReviews = user.ratings.map((rating) => {
    return {
      ...rating,
      created_at: rating.created_at.toISOString(),
      book: {
        ...rating.book,
        created_at: rating.book.created_at.toISOString(),
      },
    };
  });

  return {
    props: {
      userStats,
      userReviews,
    },
    revalidate: 60 * 60 * 1, // 1 Hour
  };
};
