import { getLatestReviews } from "@/api/get-latest-reviews";
import { getLatestUserReview } from "@/api/get-latest-user-review";
import { Rating } from "@/shared/interfaces/rating";
import { CaretRightIcon } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { BookReview } from "../components/book-review";
import { UserBookReview } from "../components/user-book-review";

interface LatestReviewsProps {
  isUserSigned: boolean;
  userId: string;
}

export function LatestReviews({ isUserSigned, userId }: LatestReviewsProps) {
  const { data: latestRatings } = useQuery<Rating[]>({
    queryKey: ["latest-reviews"],
    queryFn: getLatestReviews,
  });

  const { data: latestUserRating } = useQuery<Rating>({
    queryKey: ["latest-user-review"],
    queryFn: () => getLatestUserReview({ userId: userId }),
    enabled: !!userId && isUserSigned,
  });

  return (
    <div className="flex flex-col max-w-[608px] w-full">
      {isUserSigned && (
        <div className="flex flex-col gap-4 mb-10">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-100 leading-base">
              Sua última leitura
            </span>
            <Link
              href={"/profile"}
              className="text-sm text-purple-100 font-bold flex gap-2 items-center px-2 py-1 bg-transparent hover:bg-purple-100/6 leading-base rounded-[4px]"
            >
              Ver todas
              <CaretRightIcon width={16} height={16} />
            </Link>
          </div>
          <UserBookReview review={latestUserRating} />
        </div>
      )}
      <h2 className="mb-4 text-sm leading-base">Avaliações mais recentes</h2>
      <div className="space-y-3">
        {latestRatings &&
          latestRatings.map((rating) => {
            return <BookReview key={rating.id} review={rating} />;
          })}
      </div>
    </div>
  );
}
